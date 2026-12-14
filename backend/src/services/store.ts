import fs from 'node:fs';
import path from 'node:path';
import type { ArticleDraft, Env, SubmissionItem } from '../types';
import { buildReviewMdx, commitReviewToGitHub } from './githubSync';

export interface BackendState {
  settings: {
    spotifyPlaylistUrl: string;
    activeIssue: number;
  };
  articles: ArticleDraft[];
  votes: Record<string, number>;
  rsvps: Record<string, number>;
  submissions: SubmissionItem[];
}

const DEFAULT_STATE: BackendState = {
  settings: { spotifyPlaylistUrl: '', activeIssue: 2 },
  articles: [],
  votes: {},
  rsvps: {},
  submissions: [],
};

// In-memory state used in Workers if D1 isn't bound yet, backed by local JSON when running in Node
let memState: BackendState = structuredClone(DEFAULT_STATE);

function isNodeRuntime(): boolean {
  return typeof process !== 'undefined' && Boolean(process.versions?.node) && typeof fs?.existsSync === 'function';
}

function dataFilePath(): string {
  return path.resolve(process.cwd(), 'data', 'raga-backend.json');
}

function frontendReviewsDir(): string {
  return path.resolve(process.cwd(), '..', 'frontend', 'src', 'content', 'reviews');
}

function frontendSiteConfigPath(): string {
  return path.resolve(process.cwd(), '..', 'frontend', 'src', 'config', 'site.ts');
}

export async function loadState(env: Env): Promise<BackendState> {
  if (env.DB) {
    const sRow = await env.DB.prepare('SELECT spotify_playlist_url, active_issue FROM site_settings WHERE id = 1').first<{
      spotify_playlist_url: string;
      active_issue: number;
    }>();
    const { results: artRows } = await env.DB.prepare('SELECT * FROM articles ORDER BY updated_at DESC').all();
    const { results: subRows } = await env.DB.prepare('SELECT * FROM submissions ORDER BY created_at DESC').all();

    return {
      settings: {
        spotifyPlaylistUrl: sRow?.spotify_playlist_url || '',
        activeIssue: sRow?.active_issue || 2,
      },
      articles: (artRows || []).map((r: Record<string, unknown>) => ({
        id: String(r.id),
        slug: String(r.slug),
        title: String(r.title),
        artist: String(r.artist),
        label: String(r.label || 'Independent'),
        genre: String(r.genre || 'Indie'),
        ragaMood: String(r.raga_mood || ''),
        bpm: Number(r.bpm || 108),
        score: Number(r.score || 8.5),
        essential: Boolean(r.essential),
        excerpt: String(r.excerpt || ''),
        bodyMdx: String(r.body_mdx || ''),
        coverUrl: String(r.cover_url || '/images/album-cover-1.svg'),
        spotifyUrl: String(r.spotify_url || ''),
        author: String(r.author || 'Global Editorial Desk'),
        keyMoments: [],
        tracklist: [],
        sources: JSON.parse(String(r.sources_json || '[]')),
        originalityScore: Number(r.originality_score || 100),
        llmProvider: String(r.llm_provider || 'manual'),
        status: r.status === 'published' ? 'published' : 'draft',
        createdAt: String(r.created_at || ''),
        updatedAt: String(r.updated_at || ''),
      })),
      votes: {},
      rsvps: {},
      submissions: (subRows || []) as unknown as SubmissionItem[],
    };
  }

  if (isNodeRuntime()) {
    try {
      const p = dataFilePath();
      if (fs.existsSync(p)) {
        memState = { ...DEFAULT_STATE, ...JSON.parse(fs.readFileSync(p, 'utf8')) };
      }
    } catch {
      // ignore parse error
    }
  }
  return memState;
}

export async function saveState(next: BackendState, env: Env): Promise<void> {
  memState = next;
  if (isNodeRuntime() && !env.DB) {
    const dir = path.dirname(dataFilePath());
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(dataFilePath(), JSON.stringify(next, null, 2), 'utf8');
  }
}

export async function saveSpotifyPlaylist(url: string, env: Env): Promise<{ localSynced: boolean }> {
  const state = await loadState(env);
  state.settings.spotifyPlaylistUrl = url;
  await saveState(state, env);

  if (env.DB) {
    await env.DB.prepare('UPDATE site_settings SET spotify_playlist_url = ?, updated_at = datetime("now") WHERE id = 1')
      .bind(url)
      .run();
  }

  let localSynced = false;
  if (isNodeRuntime() && fs.existsSync(frontendSiteConfigPath())) {
    const cur = fs.readFileSync(frontendSiteConfigPath(), 'utf8');
    const updated = cur.replace(/spotifyPlaylistUrl:\s*'[^']*'/, `spotifyPlaylistUrl: '${url.replace(/'/g, "\\'")}'`);
    fs.writeFileSync(frontendSiteConfigPath(), updated, 'utf8');
    localSynced = true;
  }
  return { localSynced };
}

export async function upsertArticle(
  article: ArticleDraft,
  env: Env,
): Promise<{ article: ArticleDraft; syncedLocal: boolean; github: { committed: boolean; message: string } }> {
  const state = await loadState(env);
  const idx = state.articles.findIndex((a) => a.id === article.id || a.slug === article.slug);
  article.updatedAt = new Date().toISOString();
  if (idx >= 0) state.articles[idx] = article;
  else state.articles.unshift(article);
  await saveState(state, env);

  if (env.DB) {
    await env.DB.prepare(
      `INSERT INTO articles (id, slug, title, artist, label, genre, raga_mood, bpm, score, essential, excerpt, body_mdx, cover_url, spotify_url, author, sources_json, originality_score, llm_provider, status, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(id) DO UPDATE SET
         title=excluded.title, artist=excluded.artist, score=excluded.score, essential=excluded.essential,
         excerpt=excluded.excerpt, body_mdx=excluded.body_mdx, spotify_url=excluded.spotify_url,
         status=excluded.status, updated_at=datetime('now')`,
    )
      .bind(
        article.id,
        article.slug,
        article.title,
        article.artist,
        article.label,
        article.genre,
        article.ragaMood,
        article.bpm,
        article.score,
        article.essential ? 1 : 0,
        article.excerpt,
        article.bodyMdx,
        article.coverUrl,
        article.spotifyUrl,
        article.author,
        JSON.stringify(article.sources || []),
        article.originalityScore,
        article.llmProvider,
        article.status,
      )
      .run();
  }

  let syncedLocal = false;
  let github = { committed: false, message: 'Draft saved inside backend store.' };

  if (article.status === 'published') {
    if (isNodeRuntime() && fs.existsSync(frontendReviewsDir())) {
      const target = path.join(frontendReviewsDir(), `${article.slug}.mdx`);
      fs.writeFileSync(target, buildReviewMdx(article), 'utf8');
      syncedLocal = true;
    }
    github = await commitReviewToGitHub(article, env);
  }

  return { article, syncedLocal, github };
}

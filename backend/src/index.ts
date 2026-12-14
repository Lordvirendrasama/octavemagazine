import { Hono } from 'hono';
import { cors } from 'hono/cors';
import type { ArticleDraft, Env, SubmissionItem } from './types';
import { getProviderStatuses } from './services/llmCascade';
import { fetchMusicRssFeeds, isSafePublicHttpUrl, readSourceUrl, runMultiSourceEditorialPipeline } from './services/researchEngine';
import { fetchSpotifyMetadata } from './services/spotifyService';
import { loadState, saveSpotifyPlaylist, saveState, upsertArticle } from './services/store';
import { STUDIO_HTML } from './studioHtml';

const app = new Hono<{ Bindings: Env }>();

app.use('/api/*', async (c, next) => {
  const allowed = (c.env?.ALLOWED_ORIGINS || 'http://localhost:4500,http://127.0.0.1:4500,https://ragamagazine.com')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  return cors({
    origin: (origin) => (!origin || allowed.includes(origin) ? origin : allowed[0]),
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization'],
  })(c, next);
});

app.get('/', (c) => c.html(STUDIO_HTML));

app.get('/api/health', (c) =>
  c.json({
    ok: true,
    service: 'global-music-magazine-backend',
    magazineName: c.env?.MAGAZINE_NAME || 'International Music Magazine',
    domain: c.env?.PUBLIC_FRONTEND_URL || 'http://localhost:4500',
    timestamp: new Date().toISOString(),
  }),
);

app.get('/api/providers', (c) => {
  const env = c.env || ({} as Env);
  return c.json({
    success: true,
    llmProviders: getProviderStatuses(env),
    searchProviders: [
      { id: 'tavily', name: 'Tavily Search', limit: '1,000 credits/mo free', configured: Boolean(env.TAVILY_API_KEY) },
      { id: 'brave', name: 'Brave Search', limit: '$5/mo free (~1,000 queries, 1 RPS)', configured: Boolean(env.BRAVE_API_KEY) },
      { id: 'serper', name: 'Serper Google SERP', limit: '2,500 starter queries free', configured: Boolean(env.SERPER_API_KEY) },
      { id: 'jina', name: 'Jina Reader (r.jina.ai)', limit: '20 RPM keyless / 500 RPM w/ free key', configured: true },
      { id: 'rss', name: 'Music RSS Feeds', limit: 'Unlimited keyless public RSS', configured: true },
    ],
  });
});

app.post('/api/providers/keys', async (c) => {
  try {
    const body = (await c.req.json()) as Record<string, string>;
    const allowedKeys = [
      'GEMINI_API_KEY',
      'GROQ_API_KEY',
      'OPENROUTER_API_KEY',
      'TAVILY_API_KEY',
      'BRAVE_API_KEY',
      'SERPER_API_KEY',
      'NVIDIA_API_KEY',
      'COHERE_API_KEY',
    ];
    const updates: Record<string, string> = {};
    for (const k of allowedKeys) {
      if (typeof body[k] === 'string' && body[k].trim()) {
        updates[k] = body[k].trim();
        if (typeof process !== 'undefined' && process.env) process.env[k] = updates[k];
        if (c.env) (c.env as unknown as Record<string, string>)[k] = updates[k];
      }
    }

    if (typeof process !== 'undefined' && process.versions?.node) {
      const fs = await import('node:fs');
      const path = await import('node:path');
      const varsPath = path.resolve(process.cwd(), '.dev.vars');
      const existing = fs.existsSync(varsPath) ? fs.readFileSync(varsPath, 'utf8').split(/\r?\n/) : [];
      const map = new Map<string, string>();
      for (const line of existing) {
        const m = line.match(/^([A-Za-z0-9_]+)=(.*)$/);
        if (m) map.set(m[1], m[2]);
      }
      for (const [k, v] of Object.entries(updates)) map.set(k, v);
      const nextLines = existing.map((line) => {
        const m = line.match(/^([A-Za-z0-9_]+)=/);
        return m && map.has(m[1]) ? `${m[1]}=${map.get(m[1])}` : line;
      });
      for (const [k, v] of Object.entries(updates)) {
        if (!existing.some((l) => l.startsWith(`${k}=`))) nextLines.push(`${k}=${v}`);
      }
      fs.writeFileSync(varsPath, nextLines.join('\n'), 'utf8');
    }

    return c.json({ success: true, updated: Object.keys(updates) });
  } catch (err) {
    return c.json({ success: false, error: err instanceof Error ? err.message : String(err) }, 500);
  }
});

app.get('/api/feeds/music', async (c) => {
  const leads = await fetchMusicRssFeeds(4);
  return c.json({ success: true, count: leads.length, leads });
});

app.get('/api/sources/read', async (c) => {
  const rawUrl = (c.req.query('url') || '').trim();
  if (!rawUrl || !isSafePublicHttpUrl(rawUrl)) {
    return c.json({ success: false, error: 'Provide a valid public http(s) source article URL.' }, 400);
  }
  try {
    const doc = await readSourceUrl(rawUrl, c.env || ({} as Env));
    return c.json({ success: true, source: doc });
  } catch (err) {
    return c.json({ success: false, error: err instanceof Error ? err.message : String(err) }, 500);
  }
});

app.post('/api/ai/research-and-draft', async (c) => {
  try {
    const body = (await c.req.json()) as { sourceUrl?: string; topic?: string; angle?: string; leadSummary?: string };
    if (!body.sourceUrl && !body.topic) {
      return c.json({ success: false, error: 'Provide a sourceUrl or topic headline.' }, 400);
    }
    const result = await runMultiSourceEditorialPipeline(body, c.env || ({} as Env));
    return c.json({ success: true, ...result });
  } catch (err) {
    return c.json({ success: false, error: err instanceof Error ? err.message : String(err) }, 500);
  }
});

app.get('/api/articles', async (c) => {
  const state = await loadState(c.env || ({} as Env));
  return c.json({ success: true, articles: state.articles });
});

app.post('/api/articles', async (c) => {
  try {
    const raw = (await c.req.json()) as Partial<ArticleDraft>;
    const title = (raw.title || 'Untitled Feature').trim();
    const slug =
      raw.slug ||
      title
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/-+/g, '-')
        .replace(/(^-|-$)/g, '');
    const now = new Date().toISOString();

    const article: ArticleDraft = {
      id: raw.id || `art-${Date.now()}`,
      slug: slug || `art-${Date.now()}`,
      title,
      artist: raw.artist || 'Independent Artist',
      label: raw.label || 'Independent',
      genre: raw.genre || 'Global Independent',
      ragaMood: raw.ragaMood || 'Warm Analog · Dusk',
      bpm: Number(raw.bpm) || 108,
      score: Number(raw.score) || 8.5,
      essential: Boolean(raw.essential ?? (Number(raw.score) || 8.5) >= 8.8),
      excerpt: raw.excerpt || '',
      bodyMdx: raw.bodyMdx || '',
      coverUrl: raw.coverUrl || '/images/cover-vinyl.jpg',
      spotifyUrl: raw.spotifyUrl || '',
      author: raw.author || 'OCTAVE Editorial Desk',
      keyMoments: raw.keyMoments || [],
      tracklist: raw.tracklist || [],
      sources: raw.sources || [],
      originalityScore: Number(raw.originalityScore) || 100,
      llmProvider: raw.llmProvider || 'manual',
      status: raw.status === 'published' ? 'published' : 'draft',
      createdAt: raw.createdAt || now,
      updatedAt: now,
    };

    const res = await upsertArticle(article, c.env || ({} as Env));
    return c.json({ success: true, ...res });
  } catch (err) {
    return c.json({ success: false, error: err instanceof Error ? err.message : String(err) }, 500);
  }
});

app.get('/api/public/settings', async (c) => {
  const state = await loadState(c.env || ({} as Env));
  return c.json({ success: true, settings: state.settings });
});

app.post('/api/settings/spotify', async (c) => {
  const { url } = (await c.req.json()) as { url?: string };
  const cleanUrl = (url || '').trim();
  const env = c.env || ({} as Env);
  const metadata = cleanUrl ? await fetchSpotifyMetadata(cleanUrl, env) : null;
  if (cleanUrl && !metadata) {
    return c.json({ success: false, error: 'Invalid Spotify playlist, album, or track URL.' }, 400);
  }
  const saved = await saveSpotifyPlaylist(cleanUrl, env);
  return c.json({ success: true, ...saved, metadata });
});

app.get('/api/inbox', async (c) => {
  const state = await loadState(c.env || ({} as Env));
  return c.json({
    success: true,
    submissions: state.submissions,
    votes: state.votes,
    rsvps: state.rsvps,
  });
});

app.post('/api/public/submissions', async (c) => {
  const body = (await c.req.json()) as Partial<SubmissionItem>;
  if (!body.artist || !body.title) {
    return c.json({ success: false, error: 'Artist and title are required.' }, 400);
  }
  const env = c.env || ({} as Env);
  const state = await loadState(env);
  const item: SubmissionItem = {
    id: `sub-${Date.now()}`,
    artist: body.artist,
    title: body.title,
    format: body.format || 'ALBUM REVIEW PITCH',
    city: body.city || '',
    raga: body.raga || '',
    link: body.link || '',
    notes: body.notes || '',
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  state.submissions.unshift(item);
  await saveState(state, env);

  if (env.DB) {
    await env.DB.prepare(
      'INSERT INTO submissions (id, artist, title, format, city, raga, link, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    )
      .bind(item.id, item.artist, item.title, item.format, item.city, item.raga, item.link, item.notes)
      .run();
  }
  return c.json({ success: true, submission: item });
});

app.post('/api/public/top10/vote', async (c) => {
  const { title } = (await c.req.json()) as { title?: string };
  if (!title) return c.json({ success: false, error: 'Track title required.' }, 400);
  const env = c.env || ({} as Env);
  const state = await loadState(env);
  state.votes[title] = (state.votes[title] || 0) + 1;
  await saveState(state, env);
  return c.json({ success: true, title, votes: state.votes[title] });
});

app.post('/api/public/events/:id/rsvp', async (c) => {
  const eventId = c.req.param('id');
  const env = c.env || ({} as Env);
  const state = await loadState(env);
  state.rsvps[eventId] = (state.rsvps[eventId] || 0) + 1;
  await saveState(state, env);
  return c.json({ success: true, eventId, extraRsvps: state.rsvps[eventId] });
});

export default app;

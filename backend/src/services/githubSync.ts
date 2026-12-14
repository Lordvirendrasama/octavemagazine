import type { ArticleDraft, Env } from '../types';

export function buildReviewMdx(article: ArticleDraft): string {
  const esc = (v: string) => String(v || '').replace(/"/g, '\\"');
  const dateStr = (article.createdAt || new Date().toISOString()).slice(0, 10);

  return `---
title: "${esc(article.title)}"
artist: "${esc(article.artist)}"
label: "${esc(article.label)}"
releaseDate: "${dateStr}"
score: ${Number(article.score).toFixed(1)}
essential: ${article.essential ? 'true' : 'false'}
genre: "${esc(article.genre)}"
ragaMood: "${esc(article.ragaMood)}"
prahar: "dusk"
bpm: ${Number(article.bpm) || 108}
cover: "${esc(article.coverUrl || '/images/cover-vinyl.jpg')}"
author: "${esc(article.author || 'OCTAVE Editorial Desk')}"
readTime: "${Math.max(2, Math.ceil(article.bodyMdx.split(/\s+/).length / 200))} MIN READ"
excerpt: "${esc(article.excerpt)}"${article.spotifyUrl ? `\nspotifyUrl: "${esc(article.spotifyUrl)}"` : ''}
keyMoments: []
tracklist: []
---

${article.bodyMdx.trim()}
`;
}

/**
 * Commits a published review directly to GitHub via REST API so Cloudflare Pages
 * rebuilds the site online even when your laptop is turned off.
 */
export async function commitReviewToGitHub(
  article: ArticleDraft,
  env: Env,
): Promise<{ committed: boolean; message: string }> {
  if (!env.GITHUB_TOKEN || !env.GITHUB_OWNER || !env.GITHUB_REPO) {
    return { committed: false, message: 'GitHub credentials not configured (saved to backend store).' };
  }

  const branch = env.GITHUB_BRANCH || 'main';
  const repoPath = `frontend/src/content/reviews/${article.slug}.mdx`;
  const apiUrl = `https://api.github.com/repos/${env.GITHUB_OWNER}/${env.GITHUB_REPO}/contents/${repoPath}`;
  const headers = {
    Authorization: `Bearer ${env.GITHUB_TOKEN}`,
    Accept: 'application/vnd.github+json',
    'User-Agent': 'GlobalMusicMagazine-Backend',
    'Content-Type': 'application/json',
  };

  let existingSha: string | undefined;
  const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers });
  if (getRes.ok) {
    const existing = (await getRes.json()) as { sha?: string };
    existingSha = existing.sha;
  }

  const mdxContent = buildReviewMdx(article);
  const encoded = btoa(unescape(encodeURIComponent(mdxContent)));

  const putRes = await fetch(apiUrl, {
    method: 'PUT',
    headers,
    body: JSON.stringify({
      message: `Publish review: ${article.slug}`,
      content: encoded,
      branch,
      ...(existingSha ? { sha: existingSha } : {}),
    }),
  });

  if (!putRes.ok) {
    const errTxt = await putRes.text();
    return { committed: false, message: `GitHub API ${putRes.status}: ${errTxt.slice(0, 140)}` };
  }

  return { committed: true, message: `Committed ${repoPath} to GitHub (${branch}).` };
}

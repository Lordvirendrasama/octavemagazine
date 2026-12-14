import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '../config/site';

export const GET: APIRoute = async () => {
  const [stories, reviews, artists] = await Promise.all([
    getCollection('stories'),
    getCollection('reviews'),
    getCollection('artists'),
  ]);

  const base = `https://${SITE_CONFIG.domain}`;
  const staticPaths = [
    '/',
    '/discover',
    '/music',
    '/artists',
    '/reviews',
    '/culture',
    '/interviews',
    '/playlists',
    '/issues',
    '/about',
    '/contact',
    '/videos',
    '/top-10',
    '/clubs',
    '/crate',
    '/submit',
  ];

  const dynamicPaths = [
    ...stories.map((s) => `/story/${s.id}`),
    ...reviews.map((r) => `/reviews/${r.id}`),
    ...artists.map((a) => `/artists/${a.id}`),
  ];

  const allUrls = [...staticPaths, ...dynamicPaths];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

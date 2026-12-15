import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../config/site';

export const GET: APIRoute = async () => {
  try {
    const res = await fetch(`${SITE_CONFIG.backendUrl}/api/public/sitemap.xml`, {
      cache: 'no-store',
    });
    if (res.ok) {
      const xml = await res.text();
      return new Response(xml, {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      });
    }
  } catch {}

  const base = `https://${SITE_CONFIG.domain}`;
  const fallbackXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${base}/</loc></url>
</urlset>`;
  return new Response(fallbackXml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

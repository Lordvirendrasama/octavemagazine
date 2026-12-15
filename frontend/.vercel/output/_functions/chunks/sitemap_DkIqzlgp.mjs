import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
// src/pages/sitemap.xml.ts
var sitemap_xml_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = async () => {
	try {
		const res = await fetch(`${SITE_CONFIG.backendUrl}/api/public/sitemap.xml`, { cache: "no-store" });
		if (res.ok) {
			const xml = await res.text();
			return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
		}
	} catch {}
	const fallbackXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${`https://${SITE_CONFIG.domain}`}/</loc></url>
</urlset>`;
	return new Response(fallbackXml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
// \0virtual:astro:page:src/pages/sitemap.xml@_@ts
var page = () => sitemap_xml_exports;
export { page };

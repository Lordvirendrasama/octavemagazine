import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { D as addAttribute, b as renderTemplate, f as renderComponent, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import "./compiler_BqvHDFLe.mjs";
import { c as fetchWorkerReviews, f as getAllEditorialItems, s as fetchWorkerPlaylists, t as $$OctaveLayout } from "./OctaveLayout_D-YzYDpY.mjs";
import { t as ReviewsDirectory } from "./ReviewsDirectory_DbZ8Ui4c.mjs";
import { t as PlaylistShowcase } from "./PlaylistShowcase_nxuYrSWT.mjs";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
// src/pages/music.astro
var music_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Music,
	file: () => $$file,
	url: () => $$url
});
var $$Music = createComponent(async ($$result, $$props, $$slots) => {
	const [allItems, reviews, playlists] = await Promise.all([
		getAllEditorialItems(),
		fetchWorkerReviews(),
		fetchWorkerPlaylists()
	]);
	const musicNews = allItems.filter((i) => i.category === "NEWS" || i.category === "FEATURE" || i.category === "INTERVIEW").slice(0, 4);
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, {
		"title": `Music — Releases, News & Recommendations | ${SITE_CONFIG.brandName}`,
		"description": "New music releases, critical album reviews, genre coverage, and editorial recommendations."
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="theme-page border-b theme-border px-4 py-12 sm:px-6 sm:py-16 lg:px-8"><div class="mx-auto max-w-7xl"><div class="font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">SECTION 01 // MUSIC</div><h1 class="font-display-octave mt-2 text-5xl leading-[0.88] sm:text-7xl">RELEASES, CRITIQUES &amp; NEWS</h1><p class="mt-3 max-w-2xl font-editorial text-lg theme-secondary sm:text-xl">Genre-defying records, live sessions, singles, and dispatches from recording rooms around the globe.</p></div></section><section class="theme-subtle border-b theme-border px-4 py-12 sm:px-6 lg:px-8"><div class="mx-auto max-w-7xl"><div class="mb-6 flex items-end justify-between"><h2 class="font-display-octave text-3xl sm:text-4xl">LATEST MUSIC DISPATCHES</h2><a href="/discover" class="font-mono text-xs font-bold text-[#ef0035] hover:underline">ALL STORIES →</a></div><div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">${musicNews.map((item) => renderTemplate`<a${addAttribute(item.href, "href")} data-morph-card class="group flex flex-col justify-between border theme-card p-4 transition hover:border-[var(--border-strong)]"><div><img${addAttribute(item.heroImage, "src")}${addAttribute(item.title, "alt")} class="aspect-[16/10] w-full object-cover" loading="lazy"><div class="mt-3 font-mono text-[9px] font-bold tracking-widest text-[#ef0035]">${item.category}</div><h3 class="font-display-octave mt-1 text-xl leading-tight group-hover:text-[#ef0035]">${item.title}</h3><p class="mt-2 line-clamp-2 text-xs theme-secondary">${item.subheading}</p></div><div class="mt-3 border-t theme-border pt-2 font-mono text-[10px] theme-muted">${item.readTime}</div></a>`)}</div></div></section><section class="theme-page px-4 py-12 sm:px-6 lg:px-8"><div class="mx-auto max-w-7xl"><h2 class="font-display-octave mb-6 text-3xl sm:text-4xl">REVIEW CATALOG</h2>${renderComponent($$result, "ReviewsDirectory", ReviewsDirectory, {
		"client:load": true,
		"reviews": reviews,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/ReviewsDirectory.tsx",
		"client:component-export": "default"
	})}</div></section><section class="theme-band border-t theme-border px-4 py-14 sm:px-6 lg:px-8"><div class="mx-auto max-w-7xl"><h2 class="font-display-octave mb-8 text-3xl sm:text-5xl">CURATED RECOMMENDATIONS</h2>${renderComponent($$result, "PlaylistShowcase", PlaylistShowcase, {
		"client:load": true,
		"playlists": playlists,
		"compact": true,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/PlaylistShowcase.tsx",
		"client:component-export": "default"
	})}</div></section>` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/music.astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/music.astro";
var $$url = "/music";
// \0virtual:astro:page:src/pages/music@_@astro
var page = () => music_exports;
export { page };

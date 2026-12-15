import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { b as renderTemplate, f as renderComponent, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import "./compiler_BqvHDFLe.mjs";
import { s as fetchWorkerPlaylists, t as $$OctaveLayout } from "./OctaveLayout_D-YzYDpY.mjs";
import { t as PlaylistShowcase } from "./PlaylistShowcase_nxuYrSWT.mjs";
import { t as SpotifySection } from "./SpotifySection_D2j4TCNj.mjs";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
// src/pages/playlists.astro
var playlists_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Playlists,
	file: () => $$file,
	url: () => $$url
});
var $$Playlists = createComponent(async ($$result, $$props, $$slots) => {
	const playlists = await fetchWorkerPlaylists();
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, {
		"title": `OCTAVE Selects & Playlists — ${SITE_CONFIG.brandName}`,
		"description": "Curated editorial playlists, genre collections, and live Spotify rotation from OCTAVE Magazine.",
		"darkHeader": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="theme-band px-4 py-12 sm:px-6 sm:py-16 lg:px-8"><div class="mx-auto max-w-7xl"><div class="font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">SECTION 06 // PLAYLISTS</div><h1 class="font-display-octave mt-2 text-5xl leading-[0.88] sm:text-7xl">OCTAVE SELECTS</h1><p class="mt-3 max-w-2xl font-editorial text-lg theme-secondary sm:text-xl">Curated selections by our international correspondents with real Spotify and Bandcamp links (zero placeholder audio).</p></div></section><section class="theme-band border-b theme-border px-4 pb-14 sm:px-6 lg:px-8"><div class="mx-auto max-w-7xl">${renderComponent($$result, "PlaylistShowcase", PlaylistShowcase, {
		"client:load": true,
		"playlists": playlists,
		"compact": false,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/PlaylistShowcase.tsx",
		"client:component-export": "default"
	})}</div></section><section class="theme-page px-4 py-12 sm:px-6 lg:px-8"><div class="mx-auto max-w-5xl">${renderComponent($$result, "SpotifySection", SpotifySection, {
		"client:load": true,
		"compact": false,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/SpotifySection.tsx",
		"client:component-export": "default"
	})}</div></section>` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/playlists.astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/playlists.astro";
var $$url = "/playlists";
// \0virtual:astro:page:src/pages/playlists@_@astro
var page = () => playlists_exports;
export { page };

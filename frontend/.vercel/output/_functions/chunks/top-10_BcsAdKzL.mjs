import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { b as renderTemplate, f as renderComponent, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import "./compiler_BqvHDFLe.mjs";
import { t as $$OctaveLayout, u as fetchWorkerTop10 } from "./OctaveLayout_D-YzYDpY.mjs";
import { t as Top10Widget } from "./Top10Widget_ChFldZ35.mjs";
import { t as SpotifySection } from "./SpotifySection_D2j4TCNj.mjs";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
// src/pages/top-10.astro
var top_10_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Top10,
	file: () => $$file,
	url: () => $$url
});
var $$Top10 = createComponent(async ($$result, $$props, $$slots) => {
	const rawTop10 = await fetchWorkerTop10();
	const issues = rawTop10.length > 0 && !Array.isArray(rawTop10[0]?.tracks) ? [{
		issueNumber: 1,
		issueLabel: "OCTAVE TOP 10",
		dateLabel: "LIVE CHART",
		editorNote: "Live reader-voted countdown from the OCTAVE editorial desk.",
		tracks: rawTop10.map((entry, idx) => ({
			id: entry.id,
			rank: Number(entry.rank ?? idx + 1),
			prevRank: entry.previous_rank ?? null,
			title: String(entry.title || "Untitled"),
			artist: String(entry.artist || "Unknown Artist"),
			album: String(entry.album || ""),
			raga: String(entry.genre || "Global"),
			genre: String(entry.genre || "Music"),
			bpm: Number(entry.bpm || 120),
			cover: String(entry.cover_image || entry.cover || "/images/issue-cover.jpg"),
			blurb: String(entry.blurb || ""),
			readerVotes: Number(entry.votes ?? 0),
			spotifyUrl: entry.spotify_url || entry.spotifyUrl
		})),
		canonLists: []
	}] : rawTop10;
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, { "title": `Global Top 10 — ${SITE_CONFIG.brandName}` }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="theme-band border-b theme-border px-4 py-12 sm:px-6 sm:py-16 lg:px-8"><div class="mx-auto max-w-7xl"><div class="font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">WEEKLY GLOBAL COUNTDOWN</div><h1 class="font-display-octave mt-2 text-5xl sm:text-7xl">OCTAVE TOP 10</h1><p class="mt-2 max-w-2xl font-editorial text-lg theme-secondary">Weekly rankings, reader voting, studio canon lists, and downloadable 1080×1920 posters anchored by Spotify.</p></div></section><section class="theme-page px-4 py-10 sm:px-6 lg:px-8"><div class="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12"><div class="lg:col-span-8">${renderComponent($$result, "Top10Widget", Top10Widget, {
		"client:load": true,
		"issues": issues,
		"compact": false,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/Top10Widget.tsx",
		"client:component-export": "default"
	})}</div><div class="lg:col-span-4">${renderComponent($$result, "SpotifySection", SpotifySection, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/SpotifySection.tsx",
		"client:component-export": "default"
	})}</div></div></section>` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/top-10.astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/top-10.astro";
var $$url = "/top-10";
// \0virtual:astro:page:src/pages/top-10@_@astro
var page = () => top_10_exports;
export { page };

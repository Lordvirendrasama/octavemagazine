import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { D as addAttribute, b as renderTemplate, f as renderComponent, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import "./compiler_BqvHDFLe.mjs";
import { o as fetchWorkerIssues, t as $$OctaveLayout } from "./OctaveLayout_D-YzYDpY.mjs";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
// src/pages/issues.astro
var issues_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Issues,
	file: () => $$file,
	url: () => $$url
});
var $$Issues = createComponent(async ($$result, $$props, $$slots) => {
	const sortedIssues = (await fetchWorkerIssues()).map((iss) => ({ data: iss }));
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, {
		"title": `The Issue Archive — ${SITE_CONFIG.brandName}`,
		"description": "Browse current and previous digital editions of OCTAVE Magazine featuring cover artwork and stories.",
		"darkHeader": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="theme-band border-b theme-border px-4 py-12 sm:px-6 sm:py-16 lg:px-8"><div class="mx-auto max-w-7xl"><div class="font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">SECTION 07 // DIGITAL EDITIONS</div><h1 class="font-display-octave mt-2 text-5xl leading-[0.88] sm:text-7xl">THE ISSUE ARCHIVE</h1><p class="mt-3 max-w-2xl font-editorial text-lg theme-secondary sm:text-xl">Digital magazine volumes assembling longform music interviews, reviews, and cultural photography (demonstration archive).</p></div></section><section class="theme-page px-4 py-12 sm:px-6 lg:px-8"><div class="mx-auto max-w-7xl space-y-12">${sortedIssues.map((iss) => renderTemplate`<article${addAttribute(`grid items-center gap-8 border p-5 sm:p-8 lg:grid-cols-12 ${iss.data.current ? "border-[#ef0035] theme-card-elevated shadow-md" : "theme-card"}`, "class")}><div class="lg:col-span-5"><div class="relative overflow-hidden border theme-border bg-black"><img${addAttribute(iss.data.coverImage, "src")}${addAttribute(iss.data.title, "alt")} class="aspect-[3/4] w-full object-cover" loading="lazy"><div class="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-black/85 to-transparent p-5 text-white"><div class="font-display-octave text-3xl text-white">OCTAVE</div><div class="font-mono text-[9px] font-bold tracking-[0.24em] text-[#ef0035]">${iss.data.editionCode}</div></div></div></div><div class="lg:col-span-7"><div class="flex flex-wrap items-center gap-2.5 font-mono text-[10px] font-bold tracking-[0.2em]"><span class="bg-[#ef0035] px-2.5 py-0.5 text-white">${iss.data.current ? "CURRENT ISSUE" : "PREVIOUS EDITION"}</span><span class="theme-muted">${iss.data.releaseDate}</span></div><h2 class="font-display-octave mt-3 text-4xl leading-[0.9] sm:text-6xl">${iss.data.title}</h2><p class="mt-2 font-editorial text-xl theme-secondary">${iss.data.subtitle}</p><p class="mt-3 text-sm leading-relaxed theme-muted">${iss.data.description}</p><div class="mt-6 divide-y divide-[var(--border-subtle)] border-y theme-border">${iss.data.featuredStories.map((fs, i) => renderTemplate`<a${addAttribute(fs.href, "href")} class="group flex items-center justify-between gap-4 py-3 transition hover:text-[#ef0035]"><div><div class="font-mono text-[9px] font-bold tracking-widest text-[#ef0035]">0${i + 1} · ${fs.category}</div><div class="font-bold">${fs.title}</div></div><span class="font-mono text-xs">READ →</span></a>`)}</div></div></article>`)}</div></section>` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/issues.astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/issues.astro";
var $$url = "/issues";
// \0virtual:astro:page:src/pages/issues@_@astro
var page = () => issues_exports;
export { page };

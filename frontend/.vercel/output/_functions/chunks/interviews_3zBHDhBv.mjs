import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { D as addAttribute, b as renderTemplate, f as renderComponent, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import "./compiler_BqvHDFLe.mjs";
import { f as getAllEditorialItems, t as $$OctaveLayout } from "./OctaveLayout_D-YzYDpY.mjs";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
// src/pages/interviews.astro
var interviews_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Interviews,
	file: () => $$file,
	url: () => $$url
});
var $$Interviews = createComponent(async ($$result, $$props, $$slots) => {
	const interviews = (await getAllEditorialItems()).filter((i) => i.category === "INTERVIEW");
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, {
		"title": `Interviews — Conversations With Musicians | ${SITE_CONFIG.brandName}`,
		"description": "Longform studio conversations and full-color portraits featuring international musicians and engineers.",
		"darkHeader": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="theme-band border-b theme-border px-4 py-12 sm:px-6 sm:py-16 lg:px-8"><div class="mx-auto max-w-7xl"><div class="font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">SECTION 05 // INTERVIEWS</div><h1 class="font-display-octave mt-2 text-5xl leading-[0.88] sm:text-7xl">IN CONVERSATION</h1><p class="mt-3 max-w-2xl font-editorial text-lg theme-secondary sm:text-xl">Studio portraits and signal-chain dialogues captured with natural film light (demonstration specimen interviews).</p></div></section><section class="theme-page px-4 py-12 sm:px-6 lg:px-8"><div class="mx-auto max-w-7xl space-y-12">${interviews.map((item, idx) => renderTemplate`<a${addAttribute(item.href, "href")} data-morph-card class="group grid items-center gap-8 border theme-card p-5 transition hover:border-[var(--border-strong)] sm:p-8 lg:grid-cols-12"><div class="lg:col-span-5"><img${addAttribute(item.heroImage, "src")}${addAttribute(item.title, "alt")} class="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.03]" loading="lazy"></div><div class="lg:col-span-7"><div class="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.2em]"><span class="bg-[#ef0035] px-2.5 py-0.5 text-white">DIALOGUE 0${idx + 1}</span><span class="theme-muted">${item.subCategory || "PORTRAIT"} · ${item.readTime}</span></div><h2 class="font-display-octave mt-3 text-3xl leading-[0.92] group-hover:text-[#ef0035] sm:text-5xl">${item.title}</h2>${item.pullQuote && renderTemplate`<blockquote class="my-5 border-l-4 border-[#ef0035] pl-5 font-editorial text-xl italic theme-secondary sm:text-2xl">&ldquo;${item.pullQuote}&rdquo;</blockquote>`}<p class="text-sm leading-relaxed theme-secondary">${item.subheading}</p><div class="theme-btn-contrast mt-6 inline-flex items-center px-5 py-2.5 font-mono text-xs font-bold tracking-widest transition">READ FULL INTERVIEW →</div></div></a>`)}</div></section>` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/interviews.astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/interviews.astro";
var $$url = "/interviews";
// \0virtual:astro:page:src/pages/interviews@_@astro
var page = () => interviews_exports;
export { page };

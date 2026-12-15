import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { D as addAttribute, b as renderTemplate, f as renderComponent, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import "./compiler_BqvHDFLe.mjs";
import { f as getAllEditorialItems, t as $$OctaveLayout } from "./OctaveLayout_D-YzYDpY.mjs";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
// src/pages/culture.astro
var culture_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Culture,
	file: () => $$file,
	url: () => $$url
});
var $$Culture = createComponent(async ($$result, $$props, $$slots) => {
	const cultureStories = (await getAllEditorialItems()).filter((i) => i.category === "CULTURE" || i.category === "FEATURE");
	const disciplines = [
		"FASHION",
		"ART",
		"PHOTOGRAPHY",
		"FILM",
		"DESIGN",
		"YOUTH CULTURE",
		"MOVEMENTS"
	];
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, {
		"title": `Culture — Fashion, Film, Art & Design | ${SITE_CONFIG.brandName}`,
		"description": "Where music meets fashion, visual art, photography, film, design, and youth movements worldwide."
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="theme-page border-b theme-border px-4 py-12 sm:px-6 sm:py-16 lg:px-8"><div class="mx-auto max-w-7xl"><div class="font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">SECTION 03 // CULTURE</div><h1 class="font-display-octave mt-2 text-5xl leading-[0.88] sm:text-7xl">FASHION, FILM, ART &amp; DESIGN</h1><div class="no-scrollbar mt-6 flex items-center gap-2 overflow-x-auto pb-1">${disciplines.map((d) => renderTemplate`<span class="shrink-0 border theme-border px-3.5 py-1 font-mono text-[10px] font-bold tracking-widest">${d}</span>`)}</div></div></section><section class="theme-page px-4 py-12 sm:px-6 lg:px-8"><div class="mx-auto max-w-7xl space-y-12">${cultureStories.map((cs, i) => renderTemplate`<a${addAttribute(cs.href, "href")} data-morph-card${addAttribute(`group grid items-center gap-8 border-b theme-border pb-12 lg:grid-cols-12`, "class")}><div${addAttribute(`${i % 2 === 1 ? "lg:order-2" : ""} lg:col-span-6`, "class")}><div class="overflow-hidden border theme-border bg-black/15"><img${addAttribute(cs.heroImage, "src")}${addAttribute(cs.title, "alt")} class="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.03]" loading="lazy"></div></div><div class="lg:col-span-6"><div class="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.2em]"><span class="bg-[#ef0035] px-2.5 py-0.5 text-white">0${i + 1} · ${cs.subCategory || cs.category}</span><span class="theme-muted">${cs.readTime}</span></div><h2 class="font-display-octave mt-3 text-3xl leading-[0.92] group-hover:text-[#ef0035] sm:text-5xl">${cs.title}</h2><p class="mt-3 font-editorial text-lg theme-secondary sm:text-xl">${cs.subheading}</p>${cs.pullQuote && renderTemplate`<blockquote class="mt-4 border-l-2 border-[#ef0035] pl-4 font-editorial italic theme-muted">&ldquo;${cs.pullQuote}&rdquo;</blockquote>`}<div class="mt-5 font-mono text-xs font-bold text-[#ef0035]">READ FEATURE →</div></div></a>`)}</div></section>` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/culture.astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/culture.astro";
var $$url = "/culture";
// \0virtual:astro:page:src/pages/culture@_@astro
var page = () => culture_exports;
export { page };

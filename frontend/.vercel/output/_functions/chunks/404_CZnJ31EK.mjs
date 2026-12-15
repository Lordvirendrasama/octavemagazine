import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { b as renderTemplate, f as renderComponent, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import "./compiler_BqvHDFLe.mjs";
import { t as $$OctaveLayout } from "./OctaveLayout_D-YzYDpY.mjs";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
// src/pages/404.astro
var _404_exports = /* @__PURE__ */ __exportAll({
	default: () => $$404,
	file: () => $$file,
	url: () => $$url
});
var $$404 = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, {
		"title": `404 — ${SITE_CONFIG.brandName}`,
		"darkHeader": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="theme-band flex min-h-[70vh] flex-col items-center justify-center px-4 text-center"><div class="font-mono text-xs font-bold tracking-[0.24em] text-[#ef0035]">404 // SIGNAL LOST</div><h1 class="font-display-octave mt-3 text-6xl sm:text-8xl">PAGE NOT FOUND</h1><p class="mt-3 max-w-md font-editorial text-lg theme-secondary">This dispatch does not exist on ${SITE_CONFIG.domain}. Return to the OCTAVE front page or explore Discover.</p><div class="mt-7 flex flex-col gap-3 sm:flex-row"><a href="/" class="min-h-[44px] inline-flex items-center justify-center bg-[#ef0035] px-7 py-2.5 font-mono text-xs font-bold tracking-widest text-white transition hover:opacity-90">BACK TO COVER →</a><a href="/discover" class="theme-btn-outline min-h-[44px] inline-flex items-center justify-center border px-7 py-2.5 font-mono text-xs font-bold transition">EXPLORE DISCOVER</a></div></section>` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/404.astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/404.astro";
var $$url = "/404";
// \0virtual:astro:page:src/pages/404@_@astro
var page = () => _404_exports;
export { page };

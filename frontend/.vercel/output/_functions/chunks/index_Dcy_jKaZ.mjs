import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { b as renderTemplate, f as renderComponent, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import "./compiler_BqvHDFLe.mjs";
import { c as fetchWorkerReviews, t as $$OctaveLayout } from "./OctaveLayout_D-YzYDpY.mjs";
import { t as ReviewsDirectory } from "./ReviewsDirectory_DbZ8Ui4c.mjs";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
// src/pages/reviews/index.astro
var reviews_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const reviews = await fetchWorkerReviews();
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, {
		"title": `Reviews — Albums, EPs, Singles & Live | ${SITE_CONFIG.brandName}`,
		"description": "Album reviews, EP critiques, singles, and live performance dispatches rated on OCTAVE."
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="theme-page border-b theme-border px-4 py-12 sm:px-6 sm:py-16 lg:px-8"><div class="mx-auto max-w-7xl"><div class="font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">SECTION 04 // REVIEWS</div><h1 class="font-display-octave mt-2 text-5xl leading-[0.88] sm:text-7xl">ALBUM, EP &amp; LIVE REVIEWS</h1><p class="mt-3 max-w-2xl font-editorial text-lg theme-secondary sm:text-xl">Critical verdicts paired with 10-point geometric score dials, signal timestamps, and two-critic split takes.</p></div></section><section class="theme-page px-4 py-10 sm:px-6 lg:px-8"><div class="mx-auto max-w-7xl">${renderComponent($$result, "ReviewsDirectory", ReviewsDirectory, {
		"client:load": true,
		"reviews": reviews,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/ReviewsDirectory.tsx",
		"client:component-export": "default"
	})}</div></section>` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/reviews/index.astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/reviews/index.astro";
var $$url = "/reviews";
// \0virtual:astro:page:src/pages/reviews/index@_@astro
var page = () => reviews_exports;
export { page };

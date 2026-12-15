import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { b as renderTemplate, f as renderComponent, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import "./compiler_BqvHDFLe.mjs";
import { t as $$OctaveLayout } from "./OctaveLayout_D-YzYDpY.mjs";
import { t as SubmitForm } from "./SubmitForm_oiQSPojo.mjs";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
// src/pages/submit.astro
var submit_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Submit,
	file: () => $$file,
	url: () => $$url
});
var $$Submit = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, { "title": `Editorial Submissions — ${SITE_CONFIG.brandName}` }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="theme-page border-b theme-border px-4 py-12 sm:px-6 sm:py-16 lg:px-8"><div class="mx-auto max-w-7xl"><div class="font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">MUSICIANS WORLDWIDE // ${SITE_CONFIG.domain.toUpperCase()}</div><h1 class="font-display-octave mt-2 text-5xl sm:text-7xl">SUBMIT A RELEASE OR PITCH</h1></div></section><section class="theme-subtle px-4 py-12 sm:px-6 lg:px-8"><div class="mx-auto max-w-7xl">${renderComponent($$result, "SubmitForm", SubmitForm, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/SubmitForm.tsx",
		"client:component-export": "default"
	})}</div></section>` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/submit.astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/submit.astro";
var $$url = "/submit";
// \0virtual:astro:page:src/pages/submit@_@astro
var page = () => submit_exports;
export { page };

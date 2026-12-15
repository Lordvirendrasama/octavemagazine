import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { b as renderTemplate, f as renderComponent, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import "./compiler_BqvHDFLe.mjs";
import { t as $$OctaveLayout } from "./OctaveLayout_D-YzYDpY.mjs";
import { t as SubmitForm } from "./SubmitForm_oiQSPojo.mjs";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
// src/pages/contact.astro
var contact_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Contact,
	file: () => $$file,
	url: () => $$url
});
var $$Contact = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, {
		"title": `Contact & Submissions — ${SITE_CONFIG.brandName}`,
		"description": "Reach OCTAVE Magazine for general enquiries, editorial submissions, artist & PR pitches, and collaborations."
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="theme-page border-b theme-border px-4 py-12 sm:px-6 sm:py-16 lg:px-8"><div class="mx-auto max-w-7xl"><div class="font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">ENQUIRIES &amp; PITCHES // ${SITE_CONFIG.domain.toUpperCase()}</div><h1 class="font-display-octave mt-2 text-5xl leading-[0.88] sm:text-7xl">CONTACT OCTAVE</h1><p class="mt-3 max-w-2xl font-editorial text-lg theme-secondary sm:text-xl">General enquiries, editorial submissions, artist/PR press kits, and brand collaborations route directly into our editorial inbox.</p></div></section><section class="theme-subtle px-4 py-12 sm:px-6 lg:px-8"><div class="mx-auto max-w-7xl">${renderComponent($$result, "SubmitForm", SubmitForm, {
		"client:load": true,
		"heading": "CONTACT & SUBMISSIONS",
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/SubmitForm.tsx",
		"client:component-export": "default"
	})}</div></section>` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/contact.astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/contact.astro";
var $$url = "/contact";
// \0virtual:astro:page:src/pages/contact@_@astro
var page = () => contact_exports;
export { page };

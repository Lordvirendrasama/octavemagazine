import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import { t as createAstro } from "./compiler_BqvHDFLe.mjs";
// src/pages/admin/index.astro
var admin_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	return Astro.redirect("https://octave-magazine-engine.viren389.workers.dev", 302);
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/admin/index.astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/admin/index.astro";
var $$url = "/admin";
// \0virtual:astro:page:src/pages/admin/index@_@astro
var page = () => admin_exports;
export { page };

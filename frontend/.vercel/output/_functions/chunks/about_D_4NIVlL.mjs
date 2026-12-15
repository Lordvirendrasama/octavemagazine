import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { b as renderTemplate, f as renderComponent, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import "./compiler_BqvHDFLe.mjs";
import { h as OctaveLogo, l as fetchWorkerSettings, p as NewsletterSignup, t as $$OctaveLayout } from "./OctaveLayout_D-YzYDpY.mjs";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
// src/pages/about.astro
var about_exports = /* @__PURE__ */ __exportAll({
	default: () => $$About,
	file: () => $$file,
	url: () => $$url
});
var $$About = createComponent(async ($$result, $$props, $$slots) => {
	const settings = await fetchWorkerSettings();
	const brandName = settings?.brandName || SITE_CONFIG.brandName;
	const tagline = settings?.brandTagline || SITE_CONFIG.positioning;
	const aboutCopy = settings?.aboutCopy;
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, {
		"title": `About — ${brandName}`,
		"description": `${brandName} editorial mission: ${tagline}`,
		"darkHeader": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="theme-band border-b theme-border px-4 py-14 sm:px-6 sm:py-20 lg:px-8"><div class="mx-auto max-w-5xl">${renderComponent($$result, "OctaveLogo", OctaveLogo, {
		"tone": "auto",
		"size": "lg",
		"showTagline": true
	})}<h1 class="font-display-octave mt-6 text-5xl leading-[0.88] sm:text-7xl lg:text-8xl">${tagline}</h1><p class="mt-6 font-editorial text-2xl leading-snug theme-secondary sm:text-3xl">${aboutCopy || "OCTAVE Magazine is an international music and visual culture publication dedicated to the craft behind recorded sound, contemporary visual style, and the human scenes shaping cities worldwide."}</p></div></section><section class="theme-page px-4 py-14 sm:px-6 lg:px-8"><div class="mx-auto grid max-w-5xl gap-10 lg:grid-cols-12"><div class="editorial-essay space-y-6 font-serif text-lg leading-[1.82] lg:col-span-7"><p>Rather than flattening every scene into algorithm trends, OCTAVE publishes longform artist conversations, honest acoustic and electronic album criticism, studio film studies, and photography-first cultural essays.</p><p>Artists&apos; own visual worlds lead our pages—never stripping original color away from portraiture, lighting, or album sleeves, while keeping our editorial architecture anchored cleanly in black, white, and editorial crimson.</p></div><div class="space-y-4 lg:col-span-5"><div class="border theme-border-strong theme-card p-6"><div class="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">EDITORIAL CORRIDORS</div><div class="mt-2 font-mono text-xs leading-relaxed theme-secondary">${SITE_CONFIG.location}</div><div class="mt-4 flex flex-wrap gap-2"><a href="/contact" class="bg-[#ef0035] px-4 py-2 font-mono text-[10px] font-bold text-white transition hover:opacity-90">CONTACT DESK →</a><a href="/submit" class="border theme-border-strong theme-btn-outline px-4 py-2 font-mono text-[10px] font-bold transition">PITCH MUSIC</a></div></div><div class="border theme-border theme-card-elevated p-6"><div class="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">STAY IN FREQUENCY</div><p class="mt-2 mb-3 text-xs theme-muted">Weekly releases and stories direct to you.</p>${renderComponent($$result, "NewsletterSignup", NewsletterSignup, {
		"client:load": true,
		"compact": true,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/NewsletterSignup.tsx",
		"client:component-export": "default"
	})}</div></div></div></section>` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/about.astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/about.astro";
var $$url = "/about";
// \0virtual:astro:page:src/pages/about@_@astro
var page = () => about_exports;
export { page };

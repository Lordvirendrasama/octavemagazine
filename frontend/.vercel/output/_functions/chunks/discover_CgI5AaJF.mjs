import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { b as renderTemplate, f as renderComponent, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import "./compiler_BqvHDFLe.mjs";
import { f as getAllEditorialItems, t as $$OctaveLayout } from "./OctaveLayout_D-YzYDpY.mjs";
import { useMemo, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { jsx, jsxs } from "react/jsx-runtime";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
// src/components/DiscoverExplorer.tsx
function DiscoverExplorer({ items }) {
	const [cat, setCat] = useState("ALL");
	const [query, setQuery] = useState("");
	const [onlyTrending, setOnlyTrending] = useState(false);
	const categories = [
		"ALL",
		"MUSIC",
		"INTERVIEW",
		"REVIEW",
		"CULTURE",
		"NEWS",
		"FEATURE"
	];
	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		return items.filter((i) => {
			if (cat === "ALL") return true;
			if (cat === "MUSIC") return i.kind === "review" || i.category === "MUSIC" || i.category === "NEWS";
			return i.category === cat;
		}).filter((i) => onlyTrending ? i.trending : true).filter((i) => !q ? true : [
			i.title,
			i.subheading,
			i.artist || "",
			i.category,
			i.subCategory || "",
			i.genre || "",
			i.author
		].join(" ").toLowerCase().includes(q));
	}, [
		items,
		cat,
		query,
		onlyTrending
	]);
	return /* @__PURE__ */ jsx(MotionConfig, {
		reducedMotion: "user",
		children: /* @__PURE__ */ jsxs("div", { children: [
			/* @__PURE__ */ jsxs("div", {
				className: "mb-8 flex flex-col gap-4 border-y theme-border py-5",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ jsx("input", {
						type: "search",
						value: query,
						onChange: (e) => setQuery(e.target.value),
						placeholder: "Search artists, interviews, gear features, fashion, film, reviews...",
						className: "theme-input min-h-[46px] flex-1 border px-4 font-mono text-xs focus:border-[#ef0035] focus:outline-none"
					}), /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setOnlyTrending((v) => !v),
						className: `min-h-[46px] shrink-0 cursor-pointer border px-5 font-mono text-[11px] font-bold tracking-wider transition ${onlyTrending ? "border-[#ef0035] bg-[#ef0035] text-white" : "theme-btn-contrast theme-border"}`,
						children: onlyTrending ? "★ TRENDING ONLY" : "TRENDING STORIES"
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "no-scrollbar flex items-center gap-2 overflow-x-auto pb-1",
					children: categories.map((c) => {
						const active = cat === c;
						return /* @__PURE__ */ jsx(motion.button, {
							type: "button",
							whileTap: { scale: .96 },
							onClick: () => setCat(c),
							"aria-pressed": active,
							className: `min-h-[38px] shrink-0 cursor-pointer rounded-full px-4 font-mono text-[10px] font-bold tracking-widest transition ${active ? "border border-[#ef0035] bg-[#ef0035] text-white shadow-sm" : "border theme-card hover:border-[var(--border-strong)]"}`,
							children: c
						}, c);
					})
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12",
				children: filtered.map((item, idx) => {
					const isLeadPair = idx < 2;
					return /* @__PURE__ */ jsxs(motion.a, {
						initial: {
							opacity: 0,
							y: 12
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .28,
							delay: Math.min(.18, idx * .03),
							ease: [
								.16,
								1,
								.3,
								1
							]
						},
						href: item.href,
						"data-morph-card": true,
						className: `group relative flex flex-col justify-between overflow-hidden border theme-card transition hover:border-[var(--border-strong)] ${isLeadPair ? "sm:col-span-1 lg:col-span-6" : "sm:col-span-1 lg:col-span-3"}`,
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
							className: "relative overflow-hidden bg-black/15",
							children: [/* @__PURE__ */ jsx("img", {
								src: item.heroImage,
								alt: item.title,
								className: `${isLeadPair ? "aspect-[16/10]" : "aspect-[4/3]"} w-full object-cover transition duration-500 group-hover:scale-[1.04]`,
								loading: "eager"
							}), /* @__PURE__ */ jsx("span", {
								className: "absolute top-3 left-3 bg-[#ef0035] px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-widest text-white",
								children: item.category
							})]
						}), /* @__PURE__ */ jsxs("div", {
							className: "p-4",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between font-mono text-[10px] theme-muted",
									children: [/* @__PURE__ */ jsx("span", { children: item.subCategory || item.genre || "FEATURE" }), item.score && /* @__PURE__ */ jsxs("span", {
										className: "font-bold text-[#ef0035]",
										children: [item.score.toFixed(1), "/10"]
									})]
								}),
								/* @__PURE__ */ jsx("h2", {
									className: `font-display-octave mt-1.5 leading-[0.95] group-hover:text-[#ef0035] ${isLeadPair ? "text-2xl sm:text-3xl" : "text-xl"}`,
									children: item.title
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-2 line-clamp-2 text-xs leading-relaxed theme-secondary",
									children: item.subheading
								})
							]
						})] }), /* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between border-t theme-border px-4 py-2.5 font-mono text-[10px] theme-muted",
							children: [/* @__PURE__ */ jsx("span", { children: item.artist || item.author }), /* @__PURE__ */ jsx("span", { children: item.readTime })]
						})]
					}, item.href + item.slug);
				})
			}, `${cat}-${onlyTrending}`),
			filtered.length === 0 && /* @__PURE__ */ jsx("div", {
				className: "border theme-border p-12 text-center font-mono text-xs theme-muted",
				children: "No stories match that filter yet. Clear search to view the full OCTAVE edition."
			})
		] })
	});
}
// src/pages/discover.astro
var discover_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Discover,
	file: () => $$file,
	url: () => $$url
});
var $$Discover = createComponent(async ($$result, $$props, $$slots) => {
	const items = await getAllEditorialItems();
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, {
		"title": `Discover — ${SITE_CONFIG.brandName}`,
		"description": "Explore global artists, music criticism, culture features, and emerging scenes curated by OCTAVE.",
		"darkHeader": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="theme-band border-b theme-border px-4 py-12 sm:px-6 sm:py-16 lg:px-8"><div class="mx-auto max-w-7xl"><div class="font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">VISUAL EXPLORATION HUB</div><h1 class="font-display-octave mt-2 text-5xl leading-[0.88] sm:text-7xl">DISCOVER OCTAVE</h1><p class="mt-3 max-w-2xl font-editorial text-lg theme-secondary sm:text-xl">New music, underground scenes, album verdicts, cultural photography, and interviews curated for curious ears worldwide.</p></div></section><section class="theme-page px-4 py-10 sm:px-6 lg:px-8"><div class="mx-auto max-w-7xl">${renderComponent($$result, "DiscoverExplorer", DiscoverExplorer, {
		"client:load": true,
		"items": items,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/DiscoverExplorer.tsx",
		"client:component-export": "default"
	})}</div></section>` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/discover.astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/discover.astro";
var $$url = "/discover";
// \0virtual:astro:page:src/pages/discover@_@astro
var page = () => discover_exports;
export { page };

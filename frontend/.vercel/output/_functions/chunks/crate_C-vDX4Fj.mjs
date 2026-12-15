import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { b as renderTemplate, f as renderComponent, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import "./compiler_BqvHDFLe.mjs";
import { t as $$OctaveLayout } from "./OctaveLayout_D-YzYDpY.mjs";
import { useEffect, useState } from "react";
import { r as toggleCrateItem, t as getCrate } from "./crateStore_I9LIuV66.mjs";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/CrateView.tsx
function CrateView() {
	const [items, setItems] = useState([]);
	const sync = () => setItems(getCrate());
	useEffect(() => {
		sync();
		window.addEventListener("raga-crate-updated", sync);
		return () => window.removeEventListener("raga-crate-updated", sync);
	}, []);
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
		className: "mb-6 flex flex-wrap items-center justify-between gap-4 border-b theme-border pb-5",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "font-mono text-xs font-bold",
			children: [
				items.length,
				" SAVED ",
				items.length === 1 ? "ITEM" : "ITEMS",
				" IN YOUR CRATE"
			]
		}), /* @__PURE__ */ jsx("a", {
			href: "/playlists",
			className: "theme-btn-contrast px-4 py-2 font-mono text-[10px] font-bold transition",
			children: "OCTAVE SELECTS ↗"
		})]
	}), items.length === 0 ? /* @__PURE__ */ jsxs("div", {
		className: "border border-dashed theme-border bg-[var(--bg-subtle)] p-8 text-center sm:p-12",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "font-display-octave text-3xl sm:text-4xl",
				children: "YOUR READING CRATE IS EMPTY"
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "mx-auto mt-2 max-w-md font-mono text-xs theme-muted",
				children: [
					"Save stories, album reviews, Top 10 tracks, or live listening events across ",
					SITE_CONFIG.brandName,
					"."
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-6 flex flex-col justify-center gap-3 sm:flex-row",
				children: [/* @__PURE__ */ jsx("a", {
					href: "/discover",
					className: "min-h-[42px] inline-flex items-center justify-center bg-[#ef0035] px-6 py-2 font-mono text-xs font-bold text-white hover:opacity-90",
					children: "EXPLORE DISCOVER"
				}), /* @__PURE__ */ jsx("a", {
					href: "/reviews",
					className: "min-h-[42px] inline-flex items-center justify-center border theme-border-strong theme-btn-outline px-6 py-2 font-mono text-xs font-bold",
					children: "BROWSE REVIEWS"
				})]
			})
		]
	}) : /* @__PURE__ */ jsx("div", {
		className: "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3",
		children: items.map((item) => /* @__PURE__ */ jsxs("article", {
			className: "flex flex-col justify-between border theme-card p-5",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-start gap-4",
				children: [/* @__PURE__ */ jsx("img", {
					src: item.cover,
					alt: item.title,
					className: "h-20 w-20 shrink-0 object-cover"
				}), /* @__PURE__ */ jsxs("div", {
					className: "min-w-0 flex-1",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "bg-[#ef0035] px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-white",
							children: item.type
						}),
						/* @__PURE__ */ jsx("a", {
							href: item.href,
							children: /* @__PURE__ */ jsx("h3", {
								className: "font-display-octave mt-1 truncate text-xl hover:text-[#ef0035]",
								children: item.title
							})
						}),
						/* @__PURE__ */ jsx("p", {
							className: "truncate font-mono text-[11px] theme-muted",
							children: item.subtitle
						})
					]
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "mt-4 flex items-center justify-between border-t theme-border pt-3",
				children: [/* @__PURE__ */ jsx("a", {
					href: item.href,
					className: "font-mono text-[10px] font-bold text-[#ef0035] hover:underline",
					children: "OPEN →"
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => toggleCrateItem(item),
					className: "cursor-pointer font-mono text-[10px] font-semibold theme-muted hover:text-[#ef0035]",
					children: "REMOVE ×"
				})]
			})]
		}, item.id))
	})] });
}
// src/pages/crate.astro
var crate_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Crate,
	file: () => $$file,
	url: () => $$url
});
var $$Crate = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, { "title": `Saved Crate — ${SITE_CONFIG.brandName}` }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="theme-page border-b theme-border px-4 py-12 sm:px-6 sm:py-16 lg:px-8"><div class="mx-auto max-w-7xl"><div class="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">PERSONAL READER ARCHIVE</div><h1 class="font-display-octave mt-2 text-5xl sm:text-7xl">SAVED CRATE</h1></div></section><section class="theme-page px-4 py-12 sm:px-6 lg:px-8"><div class="mx-auto max-w-7xl">${renderComponent($$result, "CrateView", CrateView, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/CrateView.tsx",
		"client:component-export": "default"
	})}</div></section>` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/crate.astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/crate.astro";
var $$url = "/crate";
// \0virtual:astro:page:src/pages/crate@_@astro
var page = () => crate_exports;
export { page };

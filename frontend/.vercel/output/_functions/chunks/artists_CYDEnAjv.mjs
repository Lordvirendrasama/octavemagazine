import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { b as renderTemplate, f as renderComponent, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import "./compiler_BqvHDFLe.mjs";
import { i as fetchWorkerArtists, t as $$OctaveLayout } from "./OctaveLayout_D-YzYDpY.mjs";
import { useMemo, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { jsx, jsxs } from "react/jsx-runtime";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
// src/components/ArtistsExplorer.tsx
function ArtistsExplorer({ artists }) {
	const [tier, setTier] = useState("ALL");
	const [genre, setGenre] = useState("ALL");
	const [query, setQuery] = useState("");
	const allGenres = useMemo(() => {
		const s = /* @__PURE__ */ new Set();
		artists.forEach((a) => a.genres.forEach((g) => s.add(g)));
		return ["ALL", ...Array.from(s)];
	}, [artists]);
	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		return artists.filter((a) => tier === "ALL" ? true : a.tier === tier).filter((a) => genre === "ALL" ? true : a.genres.includes(genre)).filter((a) => !q ? true : [
			a.name,
			a.location,
			a.genres.join(" "),
			a.bio
		].join(" ").toLowerCase().includes(q));
	}, [
		artists,
		tier,
		genre,
		query
	]);
	return /* @__PURE__ */ jsx(MotionConfig, {
		reducedMotion: "user",
		children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
			className: "mb-8 flex flex-col gap-4 border-y theme-border py-5",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex flex-col gap-3 sm:flex-row sm:items-center",
				children: [/* @__PURE__ */ jsx("input", {
					type: "search",
					value: query,
					onChange: (e) => setQuery(e.target.value),
					placeholder: "Search musicians by name, city (Kyoto, Lagos, Berlin...), or sound...",
					className: "theme-input min-h-[44px] flex-1 border px-4 font-mono text-xs focus:border-[#ef0035] focus:outline-none"
				}), /* @__PURE__ */ jsx("div", {
					className: "flex flex-wrap gap-1.5",
					children: [
						"ALL",
						"FEATURED",
						"EMERGING",
						"ESTABLISHED"
					].map((t) => {
						const active = tier === t;
						return /* @__PURE__ */ jsx(motion.button, {
							type: "button",
							whileTap: { scale: .96 },
							onClick: () => setTier(t),
							"aria-pressed": active,
							className: `min-h-[40px] cursor-pointer px-3.5 font-mono text-[10px] font-bold tracking-widest transition ${active ? "border border-[#ef0035] bg-[#ef0035] text-white" : "border theme-card hover:border-[var(--border-strong)]"}`,
							children: t
						}, t);
					})
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "no-scrollbar flex items-center gap-2 overflow-x-auto pb-1",
				children: allGenres.map((g) => {
					const active = genre === g;
					return /* @__PURE__ */ jsx(motion.button, {
						type: "button",
						whileTap: { scale: .96 },
						onClick: () => setGenre(g),
						"aria-pressed": active,
						className: `shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[10px] font-bold transition ${active ? "theme-btn-contrast border theme-border-strong" : "border theme-card hover:border-[var(--border-strong)]"}`,
						children: g.toUpperCase()
					}, g);
				})
			})]
		}), /* @__PURE__ */ jsx("div", {
			className: "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
			children: filtered.map((art, i) => /* @__PURE__ */ jsxs(motion.a, {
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
					delay: Math.min(.18, i * .04),
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				href: `/artists/${art.slug}`,
				"data-morph-card": true,
				className: "group relative flex flex-col justify-between overflow-hidden text-white transition",
				style: { backgroundColor: art.atmosphereBg || "#141414" },
				children: [/* @__PURE__ */ jsxs("div", {
					className: "relative overflow-hidden",
					children: [
						/* @__PURE__ */ jsx("img", {
							src: art.portrait,
							alt: art.name,
							className: "aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-[1.04]",
							loading: "eager"
						}),
						/* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" }),
						/* @__PURE__ */ jsx("div", {
							className: "absolute top-3 left-3 flex items-center gap-2 font-mono text-[9px] font-bold tracking-widest",
							children: /* @__PURE__ */ jsxs("span", {
								className: "bg-[#ef0035] px-2 py-0.5 text-white",
								children: [
									"0",
									i + 1,
									" · ",
									art.tier
								]
							})
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "p-5",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "font-mono text-[10px] tracking-widest text-white/70",
							children: art.location.toUpperCase()
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "font-display-octave mt-1 text-3xl leading-[0.94] text-white group-hover:text-[#ef0035]",
							children: art.name
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-2 line-clamp-2 text-xs leading-relaxed text-white/75",
							children: art.bio
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 font-mono text-[10px]",
							children: [/* @__PURE__ */ jsx("span", {
								className: "text-white/65",
								children: art.genres.slice(0, 2).join(" · ")
							}), /* @__PURE__ */ jsx("span", {
								className: "font-bold text-[#ef0035]",
								children: "DOSSIER →"
							})]
						})
					]
				})]
			}, art.slug))
		}, `${tier}-${genre}`)] })
	});
}
// src/pages/artists.astro
var artists_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Artists,
	file: () => $$file,
	url: () => $$url
});
var $$Artists = createComponent(async ($$result, $$props, $$slots) => {
	const artists = await fetchWorkerArtists();
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, {
		"title": `Artists Directory — ${SITE_CONFIG.brandName}`,
		"description": "Discover featured, emerging, and established musicians worldwide on OCTAVE Magazine."
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="theme-page border-b theme-border px-4 py-12 sm:px-6 sm:py-16 lg:px-8"><div class="mx-auto max-w-7xl"><div class="font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">SECTION 02 // ARTISTS</div><h1 class="font-display-octave mt-2 text-5xl leading-[0.88] sm:text-7xl">ARTISTS &amp; COLLECTIVES</h1><p class="mt-3 max-w-2xl font-editorial text-lg theme-secondary sm:text-xl">Featured composers, hardware experimentalists, brass players, and emerging studios spanning continents (demonstration showcase directory).</p></div></section><section class="theme-page px-4 py-10 sm:px-6 lg:px-8"><div class="mx-auto max-w-7xl">${renderComponent($$result, "ArtistsExplorer", ArtistsExplorer, {
		"client:load": true,
		"artists": artists,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/ArtistsExplorer.tsx",
		"client:component-export": "default"
	})}</div></section>` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/artists.astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/artists.astro";
var $$url = "/artists";
// \0virtual:astro:page:src/pages/artists@_@astro
var page = () => artists_exports;
export { page };

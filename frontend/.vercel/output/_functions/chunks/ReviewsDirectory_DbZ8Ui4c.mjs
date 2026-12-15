import { useMemo, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { i as ScoreDial } from "./OctavePrimitives_pIoF_lvy.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/ReviewsDirectory.tsx
function ReviewsDirectory({ reviews }) {
	const [formatFilter, setFormatFilter] = useState("ALL");
	const [onlyEssential, setOnlyEssential] = useState(false);
	const [sortBy, setSortBy] = useState("score");
	const [viewMode, setViewMode] = useState("grid");
	const [search, setSearch] = useState("");
	const items = useMemo(() => {
		const q = search.trim().toLowerCase();
		return reviews.filter((r) => formatFilter === "ALL" ? true : (r.format || "ALBUM").toUpperCase() === formatFilter).filter((r) => onlyEssential ? r.essential : true).filter((r) => !q ? true : [
			r.title,
			r.artist,
			r.genre,
			r.city || "",
			r.ragaMood,
			r.label
		].some((f) => f.toLowerCase().includes(q))).sort((a, b) => sortBy === "score" ? b.score - a.score : b.releaseDate.localeCompare(a.releaseDate));
	}, [
		reviews,
		formatFilter,
		onlyEssential,
		sortBy,
		search
	]);
	return /* @__PURE__ */ jsx(MotionConfig, {
		reducedMotion: "user",
		children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
			className: "mb-8 flex flex-col gap-4 border-y theme-border py-5",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ jsx("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [
						"ALL",
						"ALBUM",
						"EP",
						"SINGLE",
						"LIVE"
					].map((f) => {
						const active = formatFilter === f;
						return /* @__PURE__ */ jsx(motion.button, {
							type: "button",
							whileTap: { scale: .96 },
							onClick: () => setFormatFilter(f),
							"aria-pressed": active,
							className: `min-h-[38px] cursor-pointer rounded-full px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-widest transition ${active ? "border border-[#ef0035] bg-[#ef0035] text-white shadow-sm" : "border theme-card hover:border-[var(--border-strong)]"}`,
							children: f === "ALL" ? "ALL RELEASES" : f
						}, f);
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => setOnlyEssential((v) => !v),
							className: `min-h-[38px] cursor-pointer rounded-full px-3.5 py-1 font-mono text-[10px] font-bold transition ${onlyEssential ? "theme-btn-contrast" : "border theme-card hover:border-[#ef0035]"}`,
							children: [
								"★ ESSENTIAL (",
								reviews.filter((r) => r.essential).length,
								")"
							]
						}),
						/* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => setSortBy((s) => s === "score" ? "date" : "score"),
							className: "min-h-[38px] cursor-pointer rounded-full border theme-card px-3.5 py-1 font-mono text-[10px] font-bold hover:border-[var(--border-strong)]",
							children: ["SORT: ", sortBy === "score" ? "TOP RATED" : "NEWEST"]
						}),
						/* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => setViewMode((v) => v === "grid" ? "index" : "grid"),
							className: "min-h-[38px] cursor-pointer rounded-full border theme-border-strong theme-btn-outline px-3.5 py-1 font-mono text-[10px] font-bold transition",
							children: ["VIEW: ", viewMode === "grid" ? "INDEX TABLE" : "EDITORIAL CARDS"]
						})
					]
				})]
			}), /* @__PURE__ */ jsx("input", {
				type: "search",
				value: search,
				onChange: (e) => setSearch(e.target.value),
				placeholder: "Search reviewed albums, artists, labels, cities, or instruments...",
				className: "theme-input min-h-[42px] w-full border px-4 py-2 font-mono text-xs focus:border-[#ef0035] focus:outline-none"
			})]
		}), items.length === 0 ? /* @__PURE__ */ jsx("div", {
			className: "border theme-border p-12 text-center font-mono text-xs theme-muted",
			children: "No reviews match that filter yet. Select “ALL RELEASES” to browse the full catalog."
		}) : viewMode === "index" ? /* @__PURE__ */ jsx("div", {
			className: "divide-y divide-[var(--border-subtle)] border-b theme-border",
			children: items.map((rev, idx) => /* @__PURE__ */ jsxs("a", {
				href: `/reviews/${rev.id}`,
				"data-morph-card": true,
				className: "group grid grid-cols-1 items-center gap-3 py-4 transition hover:bg-[var(--bg-subtle)] sm:grid-cols-12 sm:px-3",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "font-mono text-xs theme-muted sm:col-span-1",
						children: String(idx + 1).padStart(2, "0")
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3 sm:col-span-5",
						children: [/* @__PURE__ */ jsx("img", {
							src: rev.cover,
							alt: rev.title,
							className: "h-12 w-12 shrink-0 object-cover"
						}), /* @__PURE__ */ jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ jsx("div", {
								className: "font-display-octave truncate text-xl leading-none group-hover:text-[#ef0035]",
								children: rev.title
							}), /* @__PURE__ */ jsx("div", {
								className: "font-mono text-xs theme-muted",
								children: rev.artist
							})]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "font-mono text-[11px] theme-muted sm:col-span-3",
						children: [
							rev.city || rev.label,
							" · ",
							rev.genre
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "font-mono text-[11px] theme-muted sm:col-span-2",
						children: [
							rev.format || "ALBUM",
							" · ",
							rev.bpm,
							" BPM"
						]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "flex items-center justify-end sm:col-span-1",
						children: /* @__PURE__ */ jsx(ScoreDial, {
							score: rev.score,
							size: 40
						})
					})
				]
			}, rev.id))
		}) : /* @__PURE__ */ jsx("div", {
			className: "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",
			children: items.map((rev, idx) => /* @__PURE__ */ jsxs(motion.article, {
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
					delay: Math.min(.18, idx * .04),
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				className: "group flex flex-col justify-between border theme-card p-5 transition hover:border-[var(--border-strong)]",
				children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("a", {
						href: `/reviews/${rev.id}`,
						"data-morph-card": true,
						className: "block overflow-hidden border theme-border bg-black/15",
						children: /* @__PURE__ */ jsx("img", {
							src: rev.cover,
							alt: `${rev.artist} - ${rev.title}`,
							className: "aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
						})
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-4 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ jsx("span", {
							className: `px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-widest ${rev.essential ? "bg-[#ef0035] text-white" : "border theme-border bg-[var(--bg-subtle)] theme-secondary"}`,
							children: rev.essential ? "★ OCTAVE ESSENTIAL" : rev.format || "ALBUM"
						}), /* @__PURE__ */ jsx(ScoreDial, {
							score: rev.score,
							size: 42
						})]
					}),
					/* @__PURE__ */ jsx("a", {
						href: `/reviews/${rev.id}`,
						children: /* @__PURE__ */ jsx("h2", {
							className: "font-display-octave mt-3 text-2xl leading-[0.95] group-hover:text-[#ef0035]",
							children: rev.title
						})
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-1 font-mono text-xs font-bold theme-secondary",
						children: [
							rev.artist,
							" · ",
							rev.city || rev.label
						]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-2.5 text-xs leading-relaxed theme-muted",
						children: rev.excerpt
					})
				] }), /* @__PURE__ */ jsxs("div", {
					className: "mt-5 flex items-center justify-between border-t theme-border pt-3",
					children: [/* @__PURE__ */ jsx("span", {
						className: "truncate font-mono text-[10px] theme-muted",
						children: rev.genre
					}), /* @__PURE__ */ jsx("a", {
						href: `/reviews/${rev.id}`,
						className: "shrink-0 font-mono text-[11px] font-bold text-[#ef0035] hover:underline",
						children: "READ →"
					})]
				})]
			}, rev.id))
		}, `${formatFilter}-${onlyEssential}-${sortBy}`)] })
	});
}
export { ReviewsDirectory as t };

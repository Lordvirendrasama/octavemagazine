import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { m as useOctaveTheme } from "./OctaveLayout_D-YzYDpY.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/PlaylistShowcase.tsx
function PlaylistShowcase({ playlists, compact = false }) {
	const [theme] = useOctaveTheme();
	const [selectedIdx, setSelectedIdx] = useState(0);
	const active = playlists[selectedIdx] || playlists[0];
	if (!active) return null;
	const isLight = theme === "light";
	return /* @__PURE__ */ jsx(MotionConfig, {
		reducedMotion: "user",
		children: /* @__PURE__ */ jsxs("div", {
			className: "grid grid-cols-1 gap-6 lg:grid-cols-12",
			children: [/* @__PURE__ */ jsx("div", {
				className: "space-y-3 lg:col-span-5",
				children: playlists.map((pl, i) => {
					const isSelected = i === selectedIdx;
					return /* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: () => setSelectedIdx(i),
						className: `group relative flex w-full cursor-pointer items-center gap-4 overflow-hidden border p-3.5 text-left transition ${isSelected ? "theme-btn-contrast border-[#ef0035] shadow-lg" : "theme-card hover:border-[var(--border-strong)]"}`,
						children: [
							isSelected && /* @__PURE__ */ jsx(motion.span, {
								layoutId: "playlist-active-rail",
								className: "absolute top-0 bottom-0 left-0 w-1 bg-[#ef0035]",
								transition: {
									type: "spring",
									stiffness: 420,
									damping: 32
								}
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "relative h-16 w-16 shrink-0 overflow-hidden bg-black",
								children: [/* @__PURE__ */ jsx("img", {
									src: pl.coverImage,
									alt: pl.title,
									className: "h-full w-full object-cover transition duration-500 group-hover:scale-105"
								}), isSelected && /* @__PURE__ */ jsxs("span", {
									className: "absolute right-1 bottom-1 flex items-end gap-[2px] bg-black/80 px-1 py-0.5",
									children: [
										/* @__PURE__ */ jsx("span", { className: "eq-bar inline-block h-2.5 w-[2px] bg-[#ef0035]" }),
										/* @__PURE__ */ jsx("span", {
											className: "eq-bar inline-block h-2.5 w-[2px] bg-[#ef0035]",
											style: { animationDelay: "0.2s" }
										}),
										/* @__PURE__ */ jsx("span", {
											className: "eq-bar inline-block h-2.5 w-[2px] bg-[#ef0035]",
											style: { animationDelay: "0.4s" }
										})
									]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "font-mono text-[9px] font-bold tracking-[0.18em] text-[#ef0035]",
										children: [
											pl.genreTag,
											" ",
											pl.isDemo ? "· DEMO" : ""
										]
									}),
									/* @__PURE__ */ jsx("div", {
										className: "font-display-octave mt-0.5 truncate text-lg leading-tight",
										children: pl.title
									}),
									/* @__PURE__ */ jsxs("div", {
										className: `mt-0.5 font-mono text-[10px] ${isSelected ? "opacity-75" : "theme-muted"}`,
										children: ["Curated by ", pl.curator]
									})
								]
							})
						]
					}, pl.id);
				})
			}), /* @__PURE__ */ jsxs("div", {
				className: `relative overflow-hidden border p-5 transition-colors duration-500 sm:p-7 lg:col-span-7 ${isLight ? "theme-card shadow-sm" : "border-white/20 text-white"}`,
				style: !isLight ? { backgroundColor: active.atmosphereBg || "#141418" } : void 0,
				children: [isLight && /* @__PURE__ */ jsx("div", {
					className: "pointer-events-none absolute top-0 right-0 left-0 h-1",
					style: { backgroundColor: active.atmosphereBg || "#ef0035" }
				}), /* @__PURE__ */ jsx(AnimatePresence, {
					mode: "wait",
					initial: false,
					children: /* @__PURE__ */ jsxs(motion.div, {
						initial: {
							opacity: 0,
							y: 10
						},
						animate: {
							opacity: 1,
							y: 0
						},
						exit: {
							opacity: 0,
							y: -8
						},
						transition: {
							duration: .28,
							ease: [
								.16,
								1,
								.3,
								1
							]
						},
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex flex-col gap-5 sm:flex-row sm:items-end",
								children: [/* @__PURE__ */ jsx("div", {
									className: "group relative aspect-square w-28 shrink-0 overflow-hidden border theme-border bg-black sm:w-36",
									children: /* @__PURE__ */ jsx("img", {
										src: active.coverImage,
										alt: active.title,
										className: "h-full w-full object-cover transition duration-700 group-hover:scale-105"
									})
								}), /* @__PURE__ */ jsxs("div", { children: [
									/* @__PURE__ */ jsxs("div", {
										className: "font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]",
										children: ["OCTAVE SELECTS // ", active.genreTag]
									}),
									/* @__PURE__ */ jsx("h3", {
										className: "font-display-octave mt-1 text-2xl leading-[0.95] sm:text-4xl",
										children: active.title
									}),
									/* @__PURE__ */ jsx("p", {
										className: `mt-2 text-xs leading-relaxed ${isLight ? "theme-secondary" : "text-white/80"}`,
										children: active.description
									}),
									/* @__PURE__ */ jsxs("div", {
										className: `mt-3 font-mono text-[10px] ${isLight ? "theme-muted" : "text-white/65"}`,
										children: [
											"CURATOR: ",
											/* @__PURE__ */ jsx("strong", {
												className: isLight ? "text-[var(--fg-primary)]" : "text-white",
												children: active.curator.toUpperCase()
											}),
											" — ",
											active.curatorRole
										]
									})
								] })]
							}),
							/* @__PURE__ */ jsx("div", {
								className: `mt-6 divide-y border-t ${isLight ? "divide-black/10 border-black/15" : "divide-white/15 border-white/15"}`,
								children: active.tracks.slice(0, compact ? 3 : 10).map((t, idx) => /* @__PURE__ */ jsxs(motion.div, {
									initial: {
										opacity: 0,
										x: -8
									},
									animate: {
										opacity: 1,
										x: 0
									},
									transition: {
										delay: idx * .04,
										duration: .25
									},
									className: "flex items-center justify-between gap-3 py-3 text-xs",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ jsxs("span", {
											className: "font-mono text-[11px] font-bold text-[#ef0035]",
											children: ["0", idx + 1]
										}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
											className: "font-bold",
											children: t.title
										}), /* @__PURE__ */ jsx("div", {
											className: `font-mono text-[10px] ${isLight ? "theme-muted" : "text-white/65"}`,
											children: t.artist
										})] })]
									}), /* @__PURE__ */ jsx("span", {
										className: `font-mono text-[11px] ${isLight ? "theme-muted" : "text-white/65"}`,
										children: t.duration
									})]
								}, t.title + idx))
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-5 flex flex-wrap items-center gap-3 pt-2",
								children: [active.spotifyUrl && /* @__PURE__ */ jsx("a", {
									href: active.spotifyUrl,
									target: "_blank",
									rel: "noreferrer",
									className: `min-h-[40px] inline-flex items-center bg-[#ef0035] px-5 font-mono text-[10px] font-bold tracking-widest text-white transition ${isLight ? "hover:bg-black hover:text-white" : "hover:bg-white hover:text-black"}`,
									children: "LISTEN ON SPOTIFY ↗"
								}), active.bandcampUrl && /* @__PURE__ */ jsx("a", {
									href: active.bandcampUrl,
									target: "_blank",
									rel: "noreferrer",
									className: `min-h-[40px] inline-flex items-center border px-5 font-mono text-[10px] font-bold tracking-widest transition ${isLight ? "border-black/25 text-black hover:border-black hover:bg-black hover:text-white" : "border-white/30 text-white hover:border-white hover:bg-white hover:text-black"}`,
									children: "SUPPORT ON BANDCAMP ↗"
								})]
							})
						]
					}, active.id)
				})]
			})]
		})
	});
}
export { PlaylistShowcase as t };

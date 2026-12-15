import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { D as addAttribute, b as renderTemplate, f as renderComponent, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import "./compiler_BqvHDFLe.mjs";
import { t as getCollection } from "./_astro_content_BLVGHTPw.mjs";
import { d as fetchWorkerVideos, t as $$OctaveLayout } from "./OctaveLayout_D-YzYDpY.mjs";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { jsx, jsxs } from "react/jsx-runtime";
import { n as CrosshairCorners, t as CornerReticles } from "./OctavePrimitives_pIoF_lvy.mjs";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
// src/components/GenerativeFilmCanvas.tsx
function GenerativeFilmCanvas({ poster = "/images/cover-session.jpg", videoUrl, playing = true, className = "" }) {
	const canvasRef = useRef(null);
	useEffect(() => {
		if (videoUrl) return;
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		let raf = 0;
		let t = Math.random() * 50;
		const draw = () => {
			const w = canvas.width;
			const h = canvas.height;
			if (playing) t += .018;
			ctx.clearRect(0, 0, w, h);
			ctx.save();
			ctx.strokeStyle = "rgba(239, 0, 53, 0.78)";
			ctx.lineWidth = 1.6;
			ctx.beginPath();
			for (let x = 0; x <= w; x += 6) {
				const y = h * .82 + Math.sin(x * .03 + t * 2.2) * (h * .045) + Math.cos(x * .07 - t * 1.4) * (h * .02);
				if (x === 0) ctx.moveTo(x, y);
				else ctx.lineTo(x, y);
			}
			ctx.stroke();
			ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
			ctx.lineWidth = 1;
			ctx.setLineDash([4, 6]);
			ctx.beginPath();
			ctx.arc(w * .5, h * .5, Math.min(w, h) * .24, t * .2, t * .2 + Math.PI * 1.65);
			ctx.stroke();
			ctx.restore();
			raf = requestAnimationFrame(draw);
		};
		raf = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(raf);
	}, [videoUrl, playing]);
	if (videoUrl) return /* @__PURE__ */ jsx("video", {
		src: videoUrl,
		poster,
		autoPlay: playing,
		muted: true,
		loop: true,
		playsInline: true,
		className: `h-full w-full object-cover ${className}`
	});
	return /* @__PURE__ */ jsxs("div", {
		className: `relative h-full w-full overflow-hidden bg-zinc-900 ${className}`,
		children: [/* @__PURE__ */ jsx("img", {
			src: poster,
			alt: "",
			className: "absolute inset-0 h-full w-full object-cover"
		}), /* @__PURE__ */ jsx("canvas", {
			ref: canvasRef,
			width: 640,
			height: 380,
			className: "pointer-events-none relative z-10 h-full w-full object-cover"
		})]
	});
}
// src/components/VideoStageCarousel.tsx
function formatClock(sec) {
	const s = Math.max(0, Math.floor(sec));
	const m = Math.floor(s / 60);
	const rem = s % 60;
	return `00:${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}
function VideoStageCarousel({ videos, initialSlug }) {
	const startIdx = initialSlug ? Math.max(0, videos.findIndex((v) => v.id === initialSlug)) : 0;
	const [activeIdx, setActiveIdx] = useState(startIdx);
	const [transitioning, setTransitioning] = useState(false);
	const [fullscreen, setFullscreen] = useState(false);
	const [playing, setPlaying] = useState(true);
	const [elapsed, setElapsed] = useState(37);
	const [drawerOpen, setDrawerOpen] = useState(false);
	const active = videos[activeIdx] || videos[0];
	const step = (dir) => {
		setTransitioning(true);
		setActiveIdx((prev) => (prev + dir + videos.length) % videos.length);
		setElapsed(37);
		window.setTimeout(() => setTransitioning(false), 260);
	};
	useEffect(() => {
		const onKey = (e) => {
			if (e.key === "Escape" && fullscreen) setFullscreen(false);
			else if (e.key === "ArrowLeft" && !fullscreen) step(-1);
			else if (e.key === "ArrowRight" && !fullscreen) step(1);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [fullscreen, videos.length]);
	useEffect(() => {
		if (!fullscreen || !playing) return;
		const id = window.setInterval(() => {
			setElapsed((s) => s + 1 >= (active?.durationSec || 240) ? 0 : s + 1);
		}, 1e3);
		return () => window.clearInterval(id);
	}, [
		fullscreen,
		playing,
		active
	]);
	if (!active) return null;
	const prevIdx = (activeIdx - 1 + videos.length) % videos.length;
	const nextIdx = (activeIdx + 1) % videos.length;
	const visibleSlots = [
		{
			item: videos[prevIdx],
			role: "prev"
		},
		{
			item: active,
			role: "active"
		},
		{
			item: videos[nextIdx],
			role: "next"
		}
	];
	return /* @__PURE__ */ jsxs("section", {
		id: "video-vault",
		"aria-label": "OCTAVE Studio Film Vault",
		className: "theme-subtle relative flex w-full flex-col items-center justify-between overflow-hidden border-y theme-border px-4 py-14 sm:px-6 sm:py-20 lg:px-8",
		children: [
			/* @__PURE__ */ jsx(CrosshairCorners, { insetClass: "inset-4 sm:inset-6" }),
			/* @__PURE__ */ jsxs("div", {
				className: "relative z-10 w-full max-w-4xl text-center",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]",
						children: [
							"STUDIO FILMS & CONTACT SHEETS // 0",
							activeIdx + 1,
							" OF 0",
							videos.length
						]
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "font-display-octave mt-2 text-4xl sm:text-6xl lg:text-7xl",
						children: active.title
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-1 font-mono text-[11px] font-medium tracking-widest theme-muted",
						children: [
							active.city,
							" · ",
							active.category
						]
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "relative z-10 my-8 flex w-full max-w-6xl items-center justify-center gap-4",
				children: [
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => step(-1),
						"aria-label": "Previous session film",
						className: "hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-paper)] font-mono text-sm font-bold transition hover:border-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--surface-paper)] md:inline-flex",
						children: "←"
					}),
					/* @__PURE__ */ jsx("div", {
						className: "grid w-full grid-cols-1 items-center gap-5 md:grid-cols-12",
						children: visibleSlots.map(({ item, role }) => {
							const isCenter = role === "active";
							return /* @__PURE__ */ jsxs("div", {
								className: isCenter ? "relative mx-auto w-full max-w-xl bg-[var(--surface-paper)] p-2.5 shadow-lg md:col-span-6 md:max-w-none" : "hidden opacity-55 transition duration-300 hover:opacity-85 md:col-span-3 md:block",
								children: [isCenter && /* @__PURE__ */ jsx(CornerReticles, {
									color: "#EF0035",
									expanded: transitioning
								}), /* @__PURE__ */ jsxs(motion.button, {
									type: "button",
									layoutId: isCenter ? `video-stage-${active.id}` : void 0,
									onClick: () => isCenter ? setFullscreen(true) : step(role === "prev" ? -1 : 1),
									className: `group relative block w-full cursor-pointer overflow-hidden rounded-lg text-left transition ${isCenter ? "aspect-[16/10] border border-[var(--ink-primary)]" : "aspect-[16/10] border border-[var(--border-subtle)]"}`,
									children: [
										/* @__PURE__ */ jsx(GenerativeFilmCanvas, {
											poster: item.poster,
											videoUrl: item.videoUrl,
											mode: item.filmMode,
											playing: isCenter
										}),
										/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" }),
										/* @__PURE__ */ jsxs("div", {
											className: "absolute inset-0 flex flex-col items-center justify-center text-center",
											children: [/* @__PURE__ */ jsx("span", {
												className: "rounded-full bg-white px-3.5 py-1 font-mono text-[10px] font-bold tracking-widest text-black shadow-sm transition group-hover:bg-[#ef0035] group-hover:text-white",
												children: isCenter ? "WATCH FILM ↗" : item.title
											}), /* @__PURE__ */ jsx("span", {
												className: "mt-1.5 font-mono text-[11px] font-semibold text-white",
												children: item.durationLabel
											})]
										})
									]
								})]
							}, `${role}-${item.id}`);
						})
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => step(1),
						"aria-label": "Next session film",
						className: "hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-paper)] font-mono text-sm font-bold transition hover:border-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--surface-paper)] md:inline-flex",
						children: "→"
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "relative z-10 mb-5 flex items-center gap-3 md:hidden",
				children: [/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => step(-1),
					className: "min-h-[42px] cursor-pointer rounded-full border border-[var(--border-subtle)] bg-[var(--surface-paper)] px-4 py-1.5 font-mono text-xs font-bold",
					children: "← PREV"
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => step(1),
					className: "min-h-[42px] cursor-pointer rounded-full border border-[var(--border-subtle)] bg-[var(--surface-paper)] px-4 py-1.5 font-mono text-xs font-bold",
					children: "NEXT →"
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "relative z-10 max-w-2xl text-center",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "text-xs font-medium leading-relaxed text-[var(--ink-muted)] sm:text-sm",
						children: active.caption
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-4 flex flex-wrap justify-center gap-1.5",
						children: active.gear.slice(0, 3).map((g) => /* @__PURE__ */ jsx("span", {
							className: "rounded-full border border-[var(--border-subtle)] bg-[var(--surface-paper)] px-2.5 py-1 font-mono text-[10px]",
							children: g
						}, g))
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row",
						children: [/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setFullscreen(true),
							className: "min-h-[44px] w-full cursor-pointer bg-[#ef0035] px-6 py-2.5 font-mono text-xs font-bold tracking-wider text-white transition hover:bg-black sm:w-auto",
							children: "EXPAND SESSION SCREENING ↗"
						}), /* @__PURE__ */ jsx("a", {
							href: "/videos",
							className: "theme-btn-outline flex min-h-[44px] w-full items-center justify-center border px-6 py-2.5 font-mono text-xs font-bold tracking-wider transition sm:w-auto",
							children: "FULL FILM ARCHIVE →"
						})]
					})
				]
			}),
			/* @__PURE__ */ jsx(AnimatePresence, { children: fullscreen && /* @__PURE__ */ jsxs(motion.div, {
				layoutId: `video-stage-${active.id}`,
				initial: { opacity: .9 },
				animate: { opacity: 1 },
				exit: { opacity: 0 },
				transition: {
					duration: .4,
					ease: [
						.19,
						1,
						.22,
						1
					]
				},
				className: "fixed inset-0 z-[75] flex flex-col justify-between bg-[#09090b] p-5 text-white sm:p-8",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "absolute inset-0",
						children: [/* @__PURE__ */ jsx(GenerativeFilmCanvas, {
							poster: active.poster,
							videoUrl: active.videoUrl,
							mode: active.filmMode,
							playing
						}), /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/85" })]
					}),
					/* @__PURE__ */ jsx(CrosshairCorners, {
						color: "#ffffff",
						insetClass: "inset-4 sm:inset-7"
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "relative z-20 flex items-start justify-between gap-4 pt-2",
						children: [
							/* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => setFullscreen(false),
								className: "flex min-h-[42px] cursor-pointer items-center justify-center rounded-full border border-white/35 bg-black/50 px-5 font-mono text-[10px] font-bold text-white backdrop-blur-md transition hover:border-white hover:bg-white hover:text-black",
								children: "ESC · BACK"
							}),
							/* @__PURE__ */ jsx("div", {
								className: "text-center",
								children: active.years.map((yr, idx) => /* @__PURE__ */ jsx("div", {
									className: `font-mono text-xs tracking-widest ${idx === 0 ? "font-bold text-[#60a5fa]" : "text-white/55"}`,
									children: yr
								}, yr))
							}),
							/* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => setDrawerOpen((d) => !d),
								className: "flex min-h-[42px] cursor-pointer items-center justify-center rounded-full bg-white px-5 font-mono text-[10px] font-bold text-black transition hover:bg-[#0047ff] hover:text-white",
								children: drawerOpen ? "HIDE NOTES" : "GEAR & CHAPTERS"
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "relative z-20 flex flex-col items-center pb-3",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "flex items-center gap-3",
								children: /* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => setPlaying((p) => !p),
									className: "cursor-pointer rounded-full bg-white px-6 py-2 font-mono text-xs font-bold tracking-widest text-black hover:bg-[#0047ff] hover:text-white",
									children: [
										playing ? "PAUSE" : "PLAY",
										" · ",
										formatClock(elapsed)
									]
								})
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-3 max-w-lg text-center text-xs leading-relaxed text-white/80",
								children: active.caption
							}),
							drawerOpen && /* @__PURE__ */ jsxs("div", {
								className: "mt-4 grid w-full max-w-2xl grid-cols-1 gap-4 rounded-xl border border-white/20 bg-black/85 p-5 backdrop-blur-xl sm:grid-cols-2",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
									className: "font-mono text-[10px] font-bold tracking-widest text-[#60a5fa]",
									children: "TIMELINE CHAPTERS"
								}), /* @__PURE__ */ jsx("ul", {
									className: "mt-2 space-y-1.5 font-mono text-xs",
									children: active.chapters.map((c) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("button", {
										type: "button",
										onClick: () => setElapsed(c.sec),
										className: "cursor-pointer text-left hover:text-[#60a5fa]",
										children: [
											"[",
											c.time,
											"] ",
											c.label
										]
									}) }, c.time))
								})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
									className: "font-mono text-[10px] font-bold tracking-widest text-[#60a5fa]",
									children: "SIGNAL PATH / GEAR"
								}), /* @__PURE__ */ jsx("ul", {
									className: "mt-2 space-y-1.5 font-mono text-xs text-white/80",
									children: active.gear.map((g) => /* @__PURE__ */ jsxs("li", { children: ["+ ", g] }, g))
								})] })]
							})
						]
					})
				]
			}) })
		]
	});
}
// src/lib/contentHelpers.ts
var VIDEO_ORDER = [
	"live-sessions",
	"crate-digs",
	"studio-breakdowns",
	"festival-docs"
];
function mapSortedVideos(rawVideos) {
	return [...rawVideos].sort((a, b) => {
		const ia = VIDEO_ORDER.indexOf(a.id);
		const ib = VIDEO_ORDER.indexOf(b.id);
		return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
	}).map((v) => ({
		id: v.id,
		title: v.data.title,
		category: v.data.category,
		city: v.data.city,
		years: v.data.years,
		durationLabel: v.data.durationLabel,
		durationSec: v.data.durationSec,
		poster: v.data.poster,
		videoUrl: v.data.videoUrl,
		filmMode: v.data.filmMode,
		caption: v.data.caption,
		chapters: v.data.chapters,
		gear: v.data.gear
	}));
}
// src/pages/videos.astro
var videos_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Videos,
	file: () => $$file,
	url: () => $$url
});
var $$Videos = createComponent(async ($$result, $$props, $$slots) => {
	const workerVideos = await fetchWorkerVideos();
	const videos = workerVideos.length > 0 ? workerVideos.map((v, idx) => ({
		id: String(v.id || v.slug || `video-${idx}`),
		title: String(v.title || "Studio Film"),
		category: String(v.category || "FILM"),
		durationLabel: String(v.duration || v.durationLabel || "04:00"),
		years: Array.isArray(v.location_tags) ? v.location_tags : typeof v.location_tags === "string" ? v.location_tags.split(",").map((s) => s.trim()).filter(Boolean) : [],
		poster: String(v.thumbnail_url || v.poster || "/images/issue-cover.jpg"),
		videoUrl: String(v.video_url || v.videoUrl || ""),
		caption: String(v.description || v.caption || ""),
		chapters: Array.isArray(v.chapters) ? v.chapters : [],
		gear: Array.isArray(v.gear) ? v.gear : []
	})) : mapSortedVideos(await getCollection("videos"));
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, { "title": `Studio Films — ${SITE_CONFIG.brandName}` }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "VideoStageCarousel", VideoStageCarousel, {
		"client:load": true,
		"videos": videos,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/VideoStageCarousel.tsx",
		"client:component-export": "default"
	})}${maybeRenderHead($$result)}<section class="theme-page px-4 py-12 sm:px-6 lg:px-8"><div class="mx-auto max-w-7xl"><div class="border-b theme-border pb-5"><div class="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">FILM ARCHIVE DIRECTORY</div><h2 class="font-display-octave mt-1 text-3xl sm:text-5xl">RECORDED REHEARSALS &amp; SIGNAL BREAKDOWNS</h2></div><div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">${videos.map((vid) => renderTemplate`<article${addAttribute(vid.id, "id")} class="border theme-card p-5 transition hover:border-[var(--border-strong)] sm:p-6"><div class="flex flex-col gap-4 sm:flex-row"><img${addAttribute(vid.poster, "src")}${addAttribute(vid.title, "alt")} class="aspect-video w-full object-cover sm:w-48" loading="lazy"><div class="min-w-0 flex-1"><div class="flex items-center justify-between font-mono text-[10px] font-bold text-[#ef0035]"><span>${vid.category}</span><span>${vid.durationLabel}</span></div><h3 class="font-display-octave mt-1 text-2xl leading-[0.95]">${vid.title}</h3><div class="mt-1 font-mono text-[11px] theme-muted">${vid.years.join(" · ")}</div><p class="mt-2 text-xs leading-relaxed theme-secondary">${vid.caption}</p></div></div><div class="mt-5 grid gap-4 border-t theme-border pt-4 sm:grid-cols-2"><div><div class="font-mono text-[10px] font-bold text-[#ef0035]">CHAPTERS</div><ul class="mt-1.5 space-y-1 font-mono text-[11px]">${vid.chapters.map((c) => renderTemplate`<li><span class="font-bold text-[#ef0035]">${c.time}</span> — ${c.label}</li>`)}</ul></div><div><div class="font-mono text-[10px] font-bold theme-muted">SIGNAL &amp; GEAR</div><ul class="mt-1.5 space-y-1 font-mono text-[11px] theme-secondary">${vid.gear.map((g) => renderTemplate`<li>+ ${g}</li>`)}</ul></div></div></article>`)}</div></div></section>` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/videos.astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/videos.astro";
var $$url = "/videos";
// \0virtual:astro:page:src/pages/videos@_@astro
var page = () => videos_exports;
export { page };

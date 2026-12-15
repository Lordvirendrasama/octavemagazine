import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { D as addAttribute, b as renderTemplate, f as renderComponent, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import "./compiler_BqvHDFLe.mjs";
import { f as getAllEditorialItems, i as fetchWorkerArtists, m as useOctaveTheme, o as fetchWorkerIssues, p as NewsletterSignup, s as fetchWorkerPlaylists, t as $$OctaveLayout, u as fetchWorkerTop10 } from "./OctaveLayout_D-YzYDpY.mjs";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { jsx, jsxs } from "react/jsx-runtime";
import { t as PlaylistShowcase } from "./PlaylistShowcase_nxuYrSWT.mjs";
import { t as SpotifySection } from "./SpotifySection_D2j4TCNj.mjs";
import { t as Top10Widget } from "./Top10Widget_ChFldZ35.mjs";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
import { i as ScoreDial } from "./OctavePrimitives_pIoF_lvy.mjs";
// src/components/HeroCoverShowcase.tsx
function HeroCoverShowcase({ items }) {
	const [theme] = useOctaveTheme();
	const [idx, setIdx] = useState(0);
	const sectionRef = useRef(null);
	const slides = items.slice(0, 4);
	const active = slides[idx] || slides[0];
	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start start", "end start"]
	});
	const bgY = useTransform(scrollYProgress, [0, 1], ["0px", "64px"]);
	const bgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.22]);
	const coverY = useTransform(scrollYProgress, [0, 1], ["0px", "-30px"]);
	const spineY = useTransform(scrollYProgress, [0, 1], ["0px", "24px"]);
	if (!active) return null;
	const isLight = theme === "light";
	const stepSlide = (delta) => {
		setIdx((prev) => (prev + delta + slides.length) % slides.length);
	};
	return /* @__PURE__ */ jsx(MotionConfig, {
		reducedMotion: "user",
		children: /* @__PURE__ */ jsxs("section", {
			id: "cover",
			ref: sectionRef,
			className: `relative overflow-hidden border-b theme-border transition-colors duration-500 ${isLight ? "bg-white text-[#09090b]" : "bg-[#09090b] text-white"}`,
			style: { backgroundColor: isLight ? "#ffffff" : active.atmosphereBg || "#09090b" },
			children: [
				/* @__PURE__ */ jsx(motion.div, {
					style: {
						y: bgY,
						scale: bgScale
					},
					className: `pointer-events-none absolute inset-0 will-change-transform ${isLight ? "opacity-10" : "opacity-25"}`,
					children: /* @__PURE__ */ jsx("img", {
						src: active.heroImage,
						alt: "",
						className: "h-full w-full object-cover blur-3xl"
					})
				}),
				/* @__PURE__ */ jsx("div", { className: `pointer-events-none absolute inset-0 ${isLight ? "bg-gradient-to-t from-white via-white/75 to-white/85" : "bg-gradient-to-t from-black via-black/45 to-black/65"}` }),
				/* @__PURE__ */ jsx("div", {
					className: "relative z-10 mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 sm:pt-10 sm:pb-16 lg:px-8",
					children: /* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "order-2 min-w-0 lg:order-1 lg:col-span-7",
							children: [/* @__PURE__ */ jsx(AnimatePresence, {
								initial: false,
								mode: "wait",
								children: /* @__PURE__ */ jsxs(motion.div, {
									initial: {
										opacity: 0,
										y: 12
									},
									animate: {
										opacity: 1,
										y: 0
									},
									exit: {
										opacity: 0,
										y: -10
									},
									transition: {
										duration: .32,
										ease: [
											.16,
											1,
											.3,
											1
										]
									},
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "flex flex-wrap items-center gap-2.5 font-mono text-[10px] font-bold tracking-[0.2em]",
											children: [
												/* @__PURE__ */ jsx("span", {
													className: "bg-[#ef0035] px-2.5 py-1 text-white",
													children: active.category
												}),
												/* @__PURE__ */ jsxs("span", {
													className: `border px-2.5 py-1 ${isLight ? "border-black/25 bg-white/80 text-black/85" : "border-white/30 text-white/90"}`,
													children: ["ISSUE 0", active.issueNumber || 2]
												}),
												active.isDemo && /* @__PURE__ */ jsx("span", {
													className: `border px-2 py-1 ${isLight ? "border-black/15 text-black/60" : "border-white/20 text-white/60"}`,
													children: "SPECIMEN EDITION"
												})
											]
										}),
										/* @__PURE__ */ jsx("h1", {
											className: `font-display-octave mt-5 text-[clamp(1.75rem,3.9vw,3.6rem)] leading-[0.95] ${isLight ? "text-[#09090b]" : "text-white"}`,
											children: active.title
										}),
										/* @__PURE__ */ jsx("p", {
											className: `mt-4 max-w-xl font-editorial text-lg leading-snug sm:text-2xl ${isLight ? "text-zinc-700" : "text-white/85"}`,
											children: active.subheading
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "mt-7 flex flex-col gap-3 sm:flex-row sm:items-center",
											children: [/* @__PURE__ */ jsx("a", {
												href: active.href,
												className: `flex min-h-[48px] items-center justify-center bg-[#ef0035] px-7 font-mono text-xs font-bold tracking-[0.16em] text-white transition ${isLight ? "hover:bg-black hover:text-white" : "hover:bg-white hover:text-black"}`,
												children: "READ COVER STORY →"
											}), /* @__PURE__ */ jsx("a", {
												href: "/discover",
												className: `flex min-h-[48px] items-center justify-center border px-7 font-mono text-xs font-bold tracking-[0.16em] backdrop-blur-sm transition ${isLight ? "border-black/30 bg-white text-black hover:border-black hover:bg-black hover:text-white" : "border-white/35 bg-black/35 text-white hover:border-white hover:bg-white hover:text-black"}`,
												children: "EXPLORE DISCOVER"
											})]
										})
									]
								}, active.slug)
							}), /* @__PURE__ */ jsx("div", {
								className: `mt-8 grid grid-cols-2 gap-2 border-t pt-4 sm:grid-cols-4 ${isLight ? "border-black/15" : "border-white/15"}`,
								children: slides.map((slide, sIdx) => {
									const isActive = sIdx === idx;
									return /* @__PURE__ */ jsxs("button", {
										type: "button",
										onClick: () => setIdx(sIdx),
										className: `relative cursor-pointer border-l-2 py-1 pl-3 text-left transition ${isActive ? isLight ? "border-transparent text-black" : "border-transparent text-white" : isLight ? "border-black/15 text-black/55 hover:border-black/45 hover:text-black" : "border-white/15 text-white/55 hover:border-white/45 hover:text-white/85"}`,
										children: [
											isActive && /* @__PURE__ */ jsx(motion.span, {
												layoutId: "hero-deck-rail",
												className: "absolute top-0 bottom-0 -left-[2px] w-[2px] bg-[#ef0035]",
												transition: {
													type: "spring",
													stiffness: 420,
													damping: 32
												}
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "font-mono text-[9px] font-bold tracking-widest text-[#ef0035]",
												children: [
													"0",
													sIdx + 1,
													" · ",
													slide.category
												]
											}),
											/* @__PURE__ */ jsx("div", {
												className: "mt-0.5 truncate font-sans text-xs font-semibold",
												children: slide.title
											})
										]
									}, slide.slug);
								})
							})]
						}), /* @__PURE__ */ jsx(motion.div, {
							style: { y: coverY },
							className: "order-1 min-w-0 lg:order-2 lg:col-span-5 will-change-transform",
							children: /* @__PURE__ */ jsxs("div", {
								className: "relative flex items-end gap-3",
								children: [/* @__PURE__ */ jsxs(motion.div, {
									style: { y: spineY },
									className: `vertical-label hidden shrink-0 font-mono text-[10px] font-bold tracking-[0.26em] sm:block will-change-transform ${isLight ? "text-black/45" : "text-white/55"}`,
									children: ["OCTAVE // COVER SERIES · 0", idx + 1]
								}), /* @__PURE__ */ jsx(motion.div, {
									drag: "x",
									dragConstraints: {
										left: 0,
										right: 0
									},
									dragElastic: .18,
									onDragEnd: (_, info) => {
										if (info.offset.x < -45 || info.velocity.x < -300) stepSlide(1);
										else if (info.offset.x > 45 || info.velocity.x > 300) stepSlide(-1);
									},
									className: "w-full touch-pan-y cursor-grab active:cursor-grabbing",
									children: /* @__PURE__ */ jsxs("a", {
										href: active.href,
										"data-morph-card": true,
										className: `group relative block w-full overflow-hidden border bg-black shadow-2xl ${isLight ? "border-black/20" : "border-white/25"}`,
										children: [
											/* @__PURE__ */ jsx(AnimatePresence, {
												initial: false,
												mode: "wait",
												children: /* @__PURE__ */ jsx(motion.img, {
													src: active.heroImage,
													alt: active.title,
													initial: {
														opacity: .55,
														scale: 1.04
													},
													animate: {
														opacity: 1,
														scale: 1
													},
													exit: { opacity: .55 },
													transition: {
														duration: .45,
														ease: [
															.16,
															1,
															.3,
															1
														]
													},
													draggable: false,
													className: "aspect-[3/4] max-h-[540px] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
												}, active.heroImage)
											}),
											/* @__PURE__ */ jsx("div", {
												className: "pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-3 sm:hidden",
												children: /* @__PURE__ */ jsxs("span", {
													className: "bg-black/75 px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest text-white backdrop-blur-sm",
													children: [
														"SWIPE ⇄ 0",
														idx + 1,
														"/0",
														slides.length
													]
												})
											}),
											/* @__PURE__ */ jsx("div", {
												className: "pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent p-4",
												children: /* @__PURE__ */ jsxs("div", {
													className: "flex items-center justify-between font-mono text-[10px] text-white/90",
													children: [/* @__PURE__ */ jsxs("span", { children: ["BY ", active.author.toUpperCase()] }), /* @__PURE__ */ jsx("span", { children: active.readTime })]
												})
											})
										]
									})
								})]
							})
						})]
					})
				})
			]
		})
	});
}
// src/components/MotionPrimitives.tsx
/**
* Simple, steady, single-direction horizontal frequency ribbon.
* Always glides smoothly in one direction with zero scroll-direction reversals.
*/
function KineticMarquee({ phrases = [], theme = "auto" }) {
	const shouldReduceMotion = useReducedMotion();
	const baseX = useMotionValue(0);
	const trackRef = useRef(null);
	const [halfWidth, setHalfWidth] = useState(0);
	const [enabled, setEnabled] = useState(true);
	const [livePhrases, setLivePhrases] = useState(phrases);
	useEffect(() => {
		let active = true;
		fetch(`${SITE_CONFIG.backendUrl}/api/public/settings`, { cache: "no-store" }).then((res) => res.ok ? res.json() : fetch(`${SITE_CONFIG.backendUrl}/api/public/site-config`, { cache: "no-store" }).then((r) => r.ok ? r.json() : null)).then((data) => {
			if (!active || !data) return;
			if (typeof data.marqueeEnabled === "boolean") setEnabled(data.marqueeEnabled);
			if (Array.isArray(data.marqueeItems) && data.marqueeItems.length > 0) setLivePhrases(data.marqueeItems.map((item) => String(item).trim()).filter(Boolean));
		}).catch(() => {});
		return () => {
			active = false;
		};
	}, []);
	useEffect(() => {
		const measure = () => {
			if (trackRef.current) setHalfWidth(trackRef.current.scrollWidth / 2);
		};
		const raf = requestAnimationFrame(measure);
		window.addEventListener("resize", measure, { passive: true });
		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener("resize", measure);
		};
	}, [livePhrases, enabled]);
	if (!enabled) return null;
	useAnimationFrame((_, delta) => {
		if (shouldReduceMotion || !halfWidth) return;
		const step = -42 * (delta / 1e3);
		let next = baseX.get() + step;
		if (next <= -halfWidth) next += halfWidth;
		baseX.set(next);
	});
	const palette = theme === "red" ? "border-y border-black bg-[#ef0035] text-white" : theme === "light" ? "border-y border-black/15 bg-white text-black" : theme === "dark" ? "border-y border-white/15 bg-black text-white" : "border-y theme-border theme-band";
	const dotColor = theme === "red" ? "bg-black" : "bg-[#ef0035]";
	const repeatCount = Math.max(2, Math.ceil(12 / Math.max(1, livePhrases.length)));
	const baseSet = Array.from({ length: repeatCount }, () => livePhrases).flat();
	const items = [...baseSet, ...baseSet];
	return /* @__PURE__ */ jsx(MotionConfig, {
		reducedMotion: "user",
		children: /* @__PURE__ */ jsx("div", {
			"aria-hidden": "true",
			className: `relative overflow-hidden py-3 select-none ${palette}`,
			children: /* @__PURE__ */ jsx(motion.div, {
				ref: trackRef,
				style: { x: shouldReduceMotion ? 0 : baseX },
				className: "flex w-max items-center gap-6 whitespace-nowrap will-change-transform",
				children: items.map((phrase, idx) => /* @__PURE__ */ jsxs("span", {
					className: "inline-flex items-center gap-6",
					children: [/* @__PURE__ */ jsx("span", {
						className: "font-display-octave text-xs tracking-[0.22em] sm:text-sm",
						children: phrase
					}), /* @__PURE__ */ jsx("span", { className: `inline-block h-1.5 w-1.5 rotate-45 ${dotColor}` })]
				}, `${phrase}-${idx}`))
			})
		})
	});
}
/**
* Inline sticky editorial chapter bar (sits in document flow beneath the marquee,
* docking cleanly at the top edge when reading without ever overlapping article text).
*/
function ChapterIndexRail({ chapters }) {
	const [activeId, setActiveId] = useState(chapters[0]?.id || "cover");
	useEffect(() => {
		if (!chapters.length) return;
		const io = new IntersectionObserver((entries) => {
			const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
			if (visible[0]?.target?.id) setActiveId(visible[0].target.id);
		}, {
			rootMargin: "-25% 0px -50% 0px",
			threshold: [
				.05,
				.25,
				.5
			]
		});
		chapters.forEach((ch) => {
			const el = document.getElementById(ch.id);
			if (el) io.observe(el);
		});
		return () => io.disconnect();
	}, [chapters]);
	const jumpTo = (id) => {
		setActiveId(id);
		if (id === "cover") {
			window.dispatchEvent(new CustomEvent("octave-programmatic-scroll", { detail: { hideHeader: false } }));
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
			window.history.replaceState(null, "", "/");
			return;
		}
		const el = document.getElementById(id);
		if (el) {
			window.dispatchEvent(new CustomEvent("octave-programmatic-scroll", { detail: { hideHeader: true } }));
			const bar = document.querySelector("nav[aria-label=\"Issue chapter index\"]");
			const barHeight = bar ? bar.getBoundingClientRect().height : 38;
			const top = el.getBoundingClientRect().top + window.scrollY - barHeight;
			window.scrollTo({
				top: Math.max(0, top),
				behavior: "smooth"
			});
			window.history.replaceState(null, "", `/#${id}`);
		}
	};
	if (!chapters.length) return null;
	return /* @__PURE__ */ jsx(MotionConfig, {
		reducedMotion: "user",
		children: /* @__PURE__ */ jsx("nav", {
			"aria-label": "Issue chapter index",
			className: "sticky top-0 z-30 hidden border-b theme-border backdrop-blur-md sm:block",
			style: {
				backgroundColor: "var(--header-bg)",
				color: "var(--fg-primary)"
			},
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8",
				children: [/* @__PURE__ */ jsx("span", {
					className: "shrink-0 font-mono text-[9px] font-bold tracking-[0.22em] theme-muted",
					children: "ISSUE INDEX"
				}), /* @__PURE__ */ jsx("div", {
					className: "no-scrollbar flex items-center gap-1 overflow-x-auto",
					children: chapters.map((ch) => {
						const isActive = ch.id === activeId;
						return /* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => jumpTo(ch.id),
							className: `relative shrink-0 cursor-pointer px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider transition ${isActive ? "text-white" : "theme-muted hover:text-[var(--fg-primary)]"}`,
							children: [isActive && /* @__PURE__ */ jsx(motion.span, {
								layoutId: "chapter-bar-pill",
								className: "absolute inset-0 bg-[#ef0035]",
								transition: {
									type: "spring",
									stiffness: 420,
									damping: 32
								}
							}), /* @__PURE__ */ jsxs("span", {
								className: "relative z-10",
								children: [
									/* @__PURE__ */ jsx("span", {
										className: isActive ? "text-white/80" : "text-[#ef0035]",
										children: ch.code
									}),
									" ",
									ch.label
								]
							})]
						}, ch.id);
					})
				})]
			})
		})
	});
}
// src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const HOMEPAGE_CHAPTERS = [
		{
			id: "cover",
			code: "00",
			label: "COVER"
		},
		{
			id: "latest",
			code: "01",
			label: "LATEST"
		},
		{
			id: "discover",
			code: "02",
			label: "DISCOVER"
		},
		{
			id: "selects",
			code: "03",
			label: "SELECTS"
		},
		{
			id: "spotlight",
			code: "04",
			label: "SPOTLIGHT"
		},
		{
			id: "culture",
			code: "05",
			label: "CULTURE"
		},
		{
			id: "issue",
			code: "06",
			label: "THE ISSUE"
		}
	];
	const [editorialItems, artists, rawPlaylists, rawIssues, rawTop10] = await Promise.all([
		getAllEditorialItems(18),
		fetchWorkerArtists(),
		fetchWorkerPlaylists(),
		fetchWorkerIssues(),
		fetchWorkerTop10()
	]);
	const heroSlides = [...editorialItems.filter((i) => i.featured).slice(0, 3), ...editorialItems.filter((i) => !i.featured).slice(0, 1)].slice(0, 4);
	const latestLead = editorialItems.find((i) => i.category === "INTERVIEW") || editorialItems[0];
	const latestReviews = editorialItems.filter((i) => i.kind === "review").slice(0, 3);
	const latestWire = editorialItems.filter((i) => i.slug !== latestLead?.slug && i.kind === "story").slice(0, 4);
	const discoverItems = editorialItems.slice(0, 6);
	const cultureStories = editorialItems.filter((i) => i.category === "CULTURE").slice(0, 3);
	const spotlightArtist = artists[0] ? {
		id: artists[0].slug || artists[0].id,
		data: artists[0]
	} : null;
	const currentIssue = rawIssues[0] ? { data: rawIssues[0] } : null;
	const playlists = rawPlaylists;
	const top10Issues = rawTop10;
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, {
		"darkHeader": true,
		"editorialItems": editorialItems,
		"artists": artists
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "HeroCoverShowcase", HeroCoverShowcase, {
		"client:load": true,
		"items": heroSlides,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/HeroCoverShowcase.tsx",
		"client:component-export": "default"
	})}${renderComponent($$result, "KineticMarquee", KineticMarquee, {
		"client:load": true,
		"theme": "auto",
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/MotionPrimitives.tsx",
		"client:component-export": "KineticMarquee"
	})}${renderComponent($$result, "ChapterIndexRail", ChapterIndexRail, {
		"client:load": true,
		"chapters": HOMEPAGE_CHAPTERS,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/MotionPrimitives.tsx",
		"client:component-export": "ChapterIndexRail"
	})}${maybeRenderHead($$result)}<section id="latest" class="anchor-section theme-page border-b theme-border"><div class="mx-auto max-w-7xl px-4 pt-8 pb-14 sm:px-6 sm:py-16 lg:px-8"><div data-reveal="up" class="reveal-up flex flex-col justify-between gap-4 border-b theme-border-strong pb-5 sm:flex-row sm:items-end"><div><div class="font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">01 // THE LATEST</div><h2 class="font-display-octave mt-1 text-4xl sm:text-6xl">DISPATCHES, INTERVIEWS &amp; CRITIQUES</h2></div><a href="/discover" class="font-mono text-xs font-bold tracking-wider hover:text-[#ef0035]">VIEW ALL COVERAGE →</a></div><div class="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">${latestLead && renderTemplate`<a${addAttribute(latestLead.href, "href")} data-morph-card class="group block lg:col-span-7"><div class="relative flex gap-3"><div data-parallax="-18" class="vertical-label hidden shrink-0 font-mono text-[10px] font-bold tracking-[0.25em] theme-muted sm:block">LEAD DISPATCH // ${latestLead.category}</div><div class="flex-1"><div data-reveal="shutter" class="reveal-shutter overflow-hidden border theme-border bg-black/15"><img data-parallax="14"${addAttribute(latestLead.heroImage, "src")}${addAttribute(latestLead.title, "alt")} class="aspect-[16/10] w-full scale-[1.12] object-cover transition duration-700 group-hover:scale-[1.15]"></div><div data-reveal="up" data-reveal-delay="60" class="reveal-up mt-4 flex flex-wrap items-center gap-3 font-mono text-[10px] font-bold tracking-widest"><span class="bg-[#ef0035] px-2.5 py-0.5 text-white">${latestLead.category}</span><span class="theme-muted">${latestLead.readTime}</span>${latestLead.isDemo && renderTemplate`<span class="border theme-border px-2 py-0.5 theme-muted">SPECIMEN</span>`}</div><h3 data-reveal="up" data-reveal-delay="100" class="reveal-up font-display-octave mt-3 text-3xl leading-[0.94] group-hover:text-[#ef0035] sm:text-5xl">${latestLead.title}</h3><p data-reveal="up" data-reveal-delay="140" class="reveal-up mt-3 max-w-2xl font-editorial text-lg leading-snug theme-secondary sm:text-xl">${latestLead.subheading}</p></div></div></a>`}<div class="flex flex-col justify-between gap-6 border-t theme-border pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"><div><div class="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">NEWSWIRE &amp; CULTURE</div><div class="mt-3 divide-y divide-[var(--border-subtle)]">${latestWire.map((story, wIdx) => renderTemplate`<a${addAttribute(story.href, "href")} data-reveal="up"${addAttribute(String(wIdx * 55), "data-reveal-delay")} class="reveal-up group block py-3.5 transition"><div class="flex items-center justify-between font-mono text-[9px] font-bold tracking-widest theme-muted"><span class="text-[#ef0035]">${story.category}</span><span>${story.readTime}</span></div><h4 class="font-display-octave mt-1 text-lg leading-tight group-hover:text-[#ef0035]">${story.title}</h4></a>`)}</div></div><div class="border-t theme-border-strong pt-5"><div class="mb-3 flex items-center justify-between font-mono text-[10px] font-bold tracking-[0.2em]"><span>LATEST RECORD SCORES</span><a href="/reviews" class="text-[#ef0035] hover:underline">ALL REVIEWS →</a></div><div class="space-y-3">${latestReviews.map((rev, rIdx) => renderTemplate`<a${addAttribute(rev.href, "href")} data-morph-card data-reveal="up"${addAttribute(String(rIdx * 65), "data-reveal-delay")} class="reveal-up group flex items-center justify-between gap-3 border theme-card-elevated p-3 transition hover:border-[var(--border-strong)]"><div class="flex min-w-0 items-center gap-3"><img${addAttribute(rev.heroImage, "src")}${addAttribute(rev.title, "alt")} class="h-12 w-12 shrink-0 object-cover" loading="lazy"><div class="min-w-0"><div class="truncate text-sm font-bold group-hover:text-[#ef0035]">${rev.title}</div><div class="truncate font-mono text-[10px] theme-muted">${rev.artist}</div></div></div>${rev.score && renderTemplate`${renderComponent($$result, "ScoreDial", ScoreDial, {
		"client:visible": true,
		"score": rev.score,
		"size": 40,
		"client:component-hydration": "visible",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/OctavePrimitives.tsx",
		"client:component-export": "ScoreDial"
	})}`}</a>`)}</div></div></div></div></div></section><section id="discover" class="anchor-section theme-subtle border-b theme-border"><div class="mx-auto max-w-7xl px-4 pt-8 pb-14 sm:px-6 sm:py-16 lg:px-8"><div data-reveal="up" class="reveal-up flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><div class="font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">02 // DISCOVER</div><h2 class="font-display-octave mt-1 text-4xl sm:text-6xl">SCENES, RELEASES &amp; SUBCULTURES</h2></div><div class="flex flex-wrap gap-2"><a href="/music" class="theme-btn-outline border px-4 py-2 font-mono text-[10px] font-bold transition">MUSIC</a><a href="/videos" class="theme-btn-outline border px-4 py-2 font-mono text-[10px] font-bold transition">FILMS</a><a href="/discover" class="bg-[#ef0035] px-4 py-2 font-mono text-[10px] font-bold text-white transition hover:opacity-90">DISCOVER HUB →</a></div></div><div data-discover-track class="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-12">${discoverItems.map((item, i) => renderTemplate`<a${addAttribute(item.href, "href")} data-morph-card data-reveal="shutter"${addAttribute(String(i % 4 * 55), "data-reveal-delay")}${addAttribute(`reveal-shutter group relative block aspect-[4/5] w-[78vw] shrink-0 snap-start overflow-hidden border theme-border bg-black transition hover:border-[#ef0035] sm:w-auto ${i < 2 ? "sm:aspect-[16/10] lg:col-span-6" : "sm:aspect-[4/5] lg:col-span-3"}`, "class")}><img${addAttribute(item.heroImage, "src")}${addAttribute(item.title, "alt")} class="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" loading="eager"><div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div><div class="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5"><span class="bg-[#ef0035] px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest text-white">${item.category}</span><h3 class="font-display-octave mt-2 text-xl leading-[0.95] text-white group-hover:text-[#ef0035] sm:text-2xl">${item.title}</h3><div class="mt-1 font-mono text-[10px] text-white/80">${item.artist || item.author}</div></div></a>`)}</div><div class="mt-3 flex items-center gap-3 sm:hidden"><span class="font-mono text-[9px] font-bold tracking-widest theme-muted">SWIPE DECK ⇄</span><div class="relative h-[2px] flex-1 overflow-hidden bg-[var(--border-subtle)]"><div data-discover-bar class="h-full w-full origin-left bg-[#ef0035] transition-transform duration-150" style="transform: scaleX(0.17)"></div></div><span data-discover-counter class="font-mono text-[9px] font-bold text-[#ef0035]">01 / 06</span></div></div></section><section id="selects" class="anchor-section theme-band border-b theme-border px-4 pt-8 pb-14 sm:px-6 sm:py-16 lg:px-8"><div class="mx-auto max-w-7xl"><div class="mb-8 flex flex-col justify-between gap-4 border-b theme-border pb-5 sm:flex-row sm:items-end"><div><div class="font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">03 // OCTAVE SELECTS</div><h2 class="font-display-octave mt-1 text-4xl sm:text-6xl">CURATED SOUND ROTATIONS</h2></div><a href="/playlists" class="font-mono text-xs font-bold text-[#ef0035] hover:underline">ALL PLAYLISTS &amp; COLLECTIONS →</a></div>${renderComponent($$result, "PlaylistShowcase", PlaylistShowcase, {
		"client:visible": true,
		"playlists": playlists,
		"compact": true,
		"client:component-hydration": "visible",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/PlaylistShowcase.tsx",
		"client:component-export": "default"
	})}<div class="mt-10 grid grid-cols-1 gap-8 border-t theme-border pt-10 lg:grid-cols-12"><div class="lg:col-span-5">${renderComponent($$result, "SpotifySection", SpotifySection, {
		"client:visible": true,
		"compact": true,
		"client:component-hydration": "visible",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/SpotifySection.tsx",
		"client:component-export": "default"
	})}</div><div class="theme-card border p-5 sm:p-6 lg:col-span-7"><div class="mb-4 flex items-end justify-between"><div><div class="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">GLOBAL CHART</div><h3 class="font-display-octave mt-1 text-3xl">OCTAVE TOP 10</h3></div><a href="/top-10" class="font-mono text-xs font-bold text-[#ef0035] hover:underline">FULL CHART →</a></div>${renderComponent($$result, "Top10Widget", Top10Widget, {
		"client:visible": true,
		"issues": top10Issues,
		"compact": true,
		"client:component-hydration": "visible",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/Top10Widget.tsx",
		"client:component-export": "default"
	})}</div></div></div></section>${spotlightArtist && renderTemplate`<section id="spotlight" class="anchor-section relative overflow-hidden text-white"${addAttribute({ backgroundColor: spotlightArtist.data.atmosphereBg || "#1b2e26" }, "style")}><div data-parallax="36" class="pointer-events-none absolute inset-0 opacity-25"><img${addAttribute(spotlightArtist.data.portrait, "src")} alt="" class="h-full w-full scale-115 object-cover blur-3xl"></div><div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/35"></div><div class="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"><div class="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"><div class="lg:col-span-6"><div data-reveal="shutter" class="reveal-shutter overflow-hidden border border-white/25 bg-black"><img data-parallax="16" data-parallax-scale="1.16"${addAttribute(spotlightArtist.data.portrait, "src")}${addAttribute(spotlightArtist.data.name, "alt")} class="aspect-[4/5] w-full scale-[1.12] object-cover" loading="lazy"></div></div><div data-reveal="up" class="reveal-up min-w-0 lg:col-span-6"><div class="flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold tracking-[0.2em]"><span class="bg-[#ef0035] px-2.5 py-1 text-white">04 // ARTIST SPOTLIGHT</span><span class="border border-white/25 px-2.5 py-1 text-white/85">${spotlightArtist.data.location.toUpperCase()}</span></div><h2 class="font-display-octave mt-5 text-[clamp(2rem,4.5vw,4.1rem)] leading-[0.92]">${spotlightArtist.data.name}</h2><p class="mt-4 font-editorial text-xl leading-snug text-white/85 sm:text-2xl">${spotlightArtist.data.bio}</p><div class="mt-6 flex flex-wrap gap-2">${spotlightArtist.data.genres.map((g) => renderTemplate`<span class="rounded-full border border-white/25 bg-black/25 px-3.5 py-1 font-mono text-[10px] font-bold">${g.toUpperCase()}</span>`)}</div><div class="mt-8 flex flex-wrap gap-3"><a${addAttribute(`/artists/${spotlightArtist.id}`, "href")} class="min-h-[46px] inline-flex items-center bg-[#ef0035] px-7 font-mono text-xs font-bold tracking-widest text-white transition hover:bg-white hover:text-black">ARTIST DOSSIER →</a><a href="/artists" class="min-h-[46px] inline-flex items-center border border-white/35 px-7 font-mono text-xs font-bold tracking-widest text-white transition hover:bg-white hover:text-black">ARTIST DIRECTORY</a></div></div></div></div></section>`}<section id="culture" class="anchor-section theme-page border-b theme-border px-4 pt-8 pb-14 sm:px-6 sm:py-16 lg:px-8"><div class="mx-auto max-w-7xl"><div data-reveal="up" class="reveal-up flex flex-col justify-between gap-4 border-b theme-border-strong pb-5 sm:flex-row sm:items-end"><div><div class="font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">05 // CULTURE &amp; MOVEMENTS</div><h2 class="font-display-octave mt-1 text-4xl sm:text-6xl">FASHION, FILM, PHOTOGRAPHY &amp; DESIGN</h2></div><a href="/culture" class="font-mono text-xs font-bold tracking-wider hover:text-[#ef0035]">CULTURE SECTION →</a></div><div class="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-stretch">${cultureStories.map((cs, idx) => renderTemplate`<a${addAttribute(cs.href, "href")} data-morph-card${addAttribute(`group flex gap-3 border-b theme-border pb-6 md:border-b-0 md:pb-0 ${idx === 0 ? "md:col-span-7" : "md:col-span-5"}`, "class")}><div data-parallax="-14" class="vertical-label shrink-0 font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">0${idx + 1} · ${cs.subCategory || "CULTURE"}</div><div class="flex flex-1 flex-col"><div data-reveal="shutter"${addAttribute(String(idx * 80), "data-reveal-delay")} class="reveal-shutter overflow-hidden border theme-border bg-black/15"><img data-parallax="14"${addAttribute(cs.heroImage, "src")}${addAttribute(cs.title, "alt")} class="h-64 w-full scale-[1.12] object-cover transition duration-700 group-hover:scale-[1.15] sm:h-80 lg:h-96" loading="eager"></div><h3 data-reveal="up" class="reveal-up font-display-octave mt-3 text-2xl leading-[0.95] group-hover:text-[#ef0035] sm:text-3xl">${cs.title}</h3><p class="mt-2 text-xs leading-relaxed theme-secondary sm:text-sm">${cs.subheading}</p></div></a>`)}</div></div></section>${currentIssue && renderTemplate`<section id="issue" class="anchor-section theme-band border-b theme-border px-4 pt-8 pb-14 sm:px-6 sm:py-16 lg:px-8"><div class="mx-auto max-w-7xl"><div class="grid items-center gap-10 lg:grid-cols-12"><div class="lg:col-span-5"><a href="/issues" data-reveal="shutter" class="reveal-shutter group relative block overflow-hidden border theme-border bg-black shadow-2xl"><img data-parallax="16" data-parallax-scale="1.16"${addAttribute(currentIssue.data.coverImage, "src")}${addAttribute(`OCTAVE ${currentIssue.data.editionCode}`, "alt")} class="aspect-[3/4] w-full scale-[1.12] object-cover transition duration-700 group-hover:scale-[1.15]" loading="lazy"><div data-parallax="-12" class="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-black/85 via-black/35 to-transparent p-5"><div class="font-display-octave text-4xl tracking-tight text-white">OCTAVE</div><div class="font-mono text-[9px] font-bold tracking-[0.26em] text-[#ef0035]">${currentIssue.data.editionCode}</div></div><div class="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-5 text-white"><div class="font-display-octave text-2xl leading-none text-white">${currentIssue.data.title}</div></div></a></div><div data-reveal="up" class="reveal-up lg:col-span-7"><div class="font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">06 // THE ISSUE · ${currentIssue.data.editionCode}</div><h2 class="font-display-octave mt-2 text-4xl leading-[0.9] sm:text-6xl">${currentIssue.data.title}</h2><p class="mt-3 font-editorial text-xl theme-secondary">${currentIssue.data.subtitle}</p><p class="mt-4 max-w-2xl text-sm leading-relaxed theme-muted">${currentIssue.data.description}</p><div class="mt-7 divide-y divide-[var(--border-subtle)] border-y theme-border">${currentIssue.data.featuredStories.map((fs, i) => renderTemplate`<a${addAttribute(fs.href, "href")} class="group flex items-center justify-between gap-4 py-3.5 transition"><div><div class="font-mono text-[9px] font-bold tracking-widest text-[#ef0035]">0${i + 1} · ${fs.category}</div><div class="font-bold group-hover:text-[#ef0035]">${fs.title}</div></div><span class="font-mono text-xs theme-muted group-hover:text-[var(--fg-primary)]">READ →</span></a>`)}</div><div class="mt-7"><a href="/issues" class="min-h-[46px] inline-flex items-center bg-[#ef0035] px-7 font-mono text-xs font-bold tracking-widest text-white transition hover:opacity-90">EXPLORE DIGITAL ISSUES →</a></div></div></div></div></section>`}<section class="border-t theme-border bg-[#ef0035] px-4 py-14 text-white sm:px-6 sm:py-16 lg:px-8"><div class="mx-auto flex max-w-7xl flex-col justify-between gap-8 lg:flex-row lg:items-center"><div class="max-w-xl"><div class="font-mono text-[10px] font-bold tracking-[0.24em] text-black">07 // DIRECT SIGNAL · WEEKLY EDITION</div><h2 class="font-display-octave mt-1 text-5xl leading-[0.88] text-white sm:text-7xl">STAY IN FREQUENCY.</h2><p class="mt-3 text-sm font-medium text-white/95">Receive new album verdicts, studio interviews, global playlists, and issue drops straight from our desk.</p></div><div class="w-full max-w-md bg-[#09090b] p-4 shadow-xl sm:p-5">${renderComponent($$result, "NewsletterSignup", NewsletterSignup, {
		"client:visible": true,
		"compact": true,
		"surface": "dark",
		"client:component-hydration": "visible",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/NewsletterSignup.tsx",
		"client:component-export": "default"
	})}</div></div></section>` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/index.astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/index.astro";
// \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
export { page };

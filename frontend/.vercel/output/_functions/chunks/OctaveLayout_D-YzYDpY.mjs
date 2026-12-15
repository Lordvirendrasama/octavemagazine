import { C as createRenderInstruction, D as addAttribute, S as renderHead, _ as renderSlot, b as renderTemplate, f as renderComponent, k as unescapeHTML, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import { t as createAstro } from "./compiler_BqvHDFLe.mjs";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { jsx, jsxs } from "react/jsx-runtime";
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// node_modules/astro/components/ClientRouter.astro
createAstro("https://astro.build");
var $$ClientRouter = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ClientRouter;
	const { fallback = "animate" } = Astro.props;
	return renderTemplate`<meta name="astro-view-transitions-enabled" content="true"><meta name="astro-view-transitions-fallback"${addAttribute(fallback, "content")}>${renderScript($$result, "E:/Coded Apps/Raga Magazine Website/frontend/node_modules/astro/components/ClientRouter.astro?astro&type=script&index=0&lang.ts")}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/node_modules/astro/components/ClientRouter.astro", void 0);
// src/components/OctaveLogo.tsx
/**
* Geometric OCTAVE MAGAZINE mark with the signature striped architectural "O".
* Supports "auto" tone driven by theme CSS custom properties for instant zero-FOUC Light/Dark contrast.
*/
function OctaveLogo({ tone = "auto", size = "md", showTagline = false, className = "" }) {
	const fillColor = tone === "light" ? "#FFFFFF" : tone === "dark" ? "#09090B" : tone === "red" ? "#EF0035" : "var(--fg-primary)";
	const subColor = tone === "light" ? "rgba(255,255,255,0.72)" : tone === "dark" ? "rgba(9,9,11,0.62)" : "var(--fg-muted)";
	const heightCls = size === "hero" ? "h-12 sm:h-16" : size === "lg" ? "h-9 sm:h-11" : size === "sm" ? "h-6" : "h-6 sm:h-8";
	const maskId = `octave-stripe-${tone}-${size}`;
	return /* @__PURE__ */ jsx("div", {
		className: `inline-flex flex-col ${className}`,
		"aria-label": "OCTAVE MAGAZINE",
		children: /* @__PURE__ */ jsxs("div", {
			className: "inline-flex items-center gap-2 sm:gap-3",
			children: [/* @__PURE__ */ jsxs("svg", {
				viewBox: "0 0 64 64",
				className: `${heightCls} w-auto shrink-0`,
				fill: "none",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("mask", {
						id: maskId,
						children: [
							/* @__PURE__ */ jsx("rect", {
								width: "64",
								height: "64",
								fill: "white"
							}),
							/* @__PURE__ */ jsx("rect", {
								x: "0",
								y: "9",
								width: "64",
								height: "3.2",
								fill: "black"
							}),
							/* @__PURE__ */ jsx("rect", {
								x: "0",
								y: "17.5",
								width: "64",
								height: "3.2",
								fill: "black"
							}),
							/* @__PURE__ */ jsx("rect", {
								x: "0",
								y: "26",
								width: "64",
								height: "3.2",
								fill: "black"
							}),
							/* @__PURE__ */ jsx("rect", {
								x: "0",
								y: "34.5",
								width: "64",
								height: "3.2",
								fill: "black"
							}),
							/* @__PURE__ */ jsx("rect", {
								x: "0",
								y: "43",
								width: "64",
								height: "3.2",
								fill: "black"
							}),
							/* @__PURE__ */ jsx("rect", {
								x: "0",
								y: "51.5",
								width: "64",
								height: "3.2",
								fill: "black"
							})
						]
					}) }),
					/* @__PURE__ */ jsx("circle", {
						cx: "32",
						cy: "32",
						r: "26",
						stroke: fillColor,
						strokeWidth: "11",
						mask: `url(#${maskId})`
					}),
					/* @__PURE__ */ jsx("circle", {
						cx: "32",
						cy: "32",
						r: "5",
						fill: "#EF0035"
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex flex-col justify-center leading-none",
				children: [/* @__PURE__ */ jsx("span", {
					className: `font-display-octave tracking-[-0.04em] ${size === "hero" ? "text-3xl sm:text-5xl" : size === "lg" ? "text-2xl sm:text-3xl" : size === "sm" ? "text-lg" : "text-lg sm:text-2xl"}`,
					style: { color: fillColor },
					children: "OCTAVE"
				}), showTagline && /* @__PURE__ */ jsx("span", {
					className: "mt-0.5 font-mono text-[8px] font-bold tracking-[0.26em] uppercase",
					style: { color: subColor },
					children: "MUSIC · CULTURE · PEOPLE"
				})]
			})]
		})
	});
}
// src/lib/themeStore.ts
var STORAGE_KEY = "octave-theme";
function getStoredTheme() {
	if (typeof window === "undefined") return "dark";
	const attr = document.documentElement.getAttribute("data-theme");
	if (attr === "light" || attr === "dark") return attr;
	try {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved === "light" || saved === "dark") return saved;
	} catch {}
	return "dark";
}
function applyTheme(theme) {
	if (typeof document === "undefined") return;
	document.documentElement.setAttribute("data-theme", theme);
	document.documentElement.style.colorScheme = theme;
	try {
		localStorage.setItem(STORAGE_KEY, theme);
	} catch {}
	window.dispatchEvent(new CustomEvent("octave-theme-changed", { detail: theme }));
}
function useOctaveTheme() {
	const [theme, setThemeState] = useState("dark");
	useEffect(() => {
		const sync = () => {
			setThemeState(getStoredTheme());
		};
		sync();
		const onThemeEvent = (e) => {
			const detail = e.detail;
			if (detail === "light" || detail === "dark") setThemeState(detail);
			else sync();
		};
		const mo = new MutationObserver(() => {
			const attr = document.documentElement.getAttribute("data-theme");
			if (attr === "light" || attr === "dark") setThemeState(attr);
		});
		mo.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["data-theme"]
		});
		window.addEventListener("octave-theme-changed", onThemeEvent);
		document.addEventListener("astro:page-load", sync);
		document.addEventListener("astro:after-swap", sync);
		return () => {
			mo.disconnect();
			window.removeEventListener("octave-theme-changed", onThemeEvent);
			document.removeEventListener("astro:page-load", sync);
			document.removeEventListener("astro:after-swap", sync);
		};
	}, []);
	const setTheme = (next) => {
		setThemeState(next);
		applyTheme(next);
	};
	const toggleTheme = () => {
		const current = getStoredTheme();
		setTheme(current === "dark" ? "light" : "dark");
	};
	return [
		theme,
		setTheme,
		toggleTheme
	];
}
// src/components/TopNav.tsx
var MOBILE_EDITORIAL_NAV = [
	{
		label: "MUSIC",
		href: "/music",
		num: "01"
	},
	{
		label: "ARTISTS",
		href: "/artists",
		num: "02"
	},
	{
		label: "CULTURE",
		href: "/culture",
		num: "03"
	},
	{
		label: "REVIEWS",
		href: "/reviews",
		num: "04"
	},
	{
		label: "INTERVIEWS",
		href: "/interviews",
		num: "05"
	},
	{
		label: "PLAYLISTS",
		href: "/playlists",
		num: "06"
	},
	{
		label: "THE ISSUE",
		href: "/issues",
		num: "07"
	},
	{
		label: "ABOUT",
		href: "/about",
		num: "08"
	}
];
function SunIcon() {
	return /* @__PURE__ */ jsxs("svg", {
		width: "13",
		height: "13",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2.2",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ jsx("circle", {
			cx: "12",
			cy: "12",
			r: "4"
		}), /* @__PURE__ */ jsx("path", { d: "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" })]
	});
}
function MoonIcon() {
	return /* @__PURE__ */ jsx("svg", {
		width: "13",
		height: "13",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2.2",
		"aria-hidden": "true",
		children: /* @__PURE__ */ jsx("path", { d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" })
	});
}
function TopNav({ searchItems = [] }) {
	const [theme, setTheme, toggleTheme] = useOctaveTheme();
	const [drawerOpen, setDrawerOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [crateCount, setCrateCount] = useState(0);
	const [currentPath, setCurrentPath] = useState("/");
	const [activeAnchor, setActiveAnchor] = useState("");
	const [headerHidden, setHeaderHidden] = useState(false);
	const [scrolledDeep, setScrolledDeep] = useState(false);
	const [readPercent, setReadPercent] = useState(0);
	const lastScrollY = useRef(0);
	const lockHeaderUntilRef = useRef(0);
	const headerRef = useRef(null);
	const { scrollY, scrollYProgress } = useScroll();
	const smoothProgress = useSpring(scrollYProgress, {
		stiffness: 220,
		damping: 30,
		restDelta: .001
	});
	useMotionValueEvent(scrollYProgress, "change", (p) => {
		setReadPercent(Math.min(100, Math.max(0, Math.round(p * 100))));
	});
	useMotionValueEvent(scrollY, "change", (latest) => {
		const prev = lastScrollY.current;
		lastScrollY.current = latest;
		setScrolledDeep(latest > 220);
		if (Date.now() < lockHeaderUntilRef.current) return;
		if (drawerOpen) {
			setHeaderHidden(false);
			return;
		}
		if (latest < 84) {
			setHeaderHidden(false);
			return;
		}
		if (latest > prev + 8) setHeaderHidden(true);
		else if (latest < prev - 6) setHeaderHidden(false);
	});
	useEffect(() => {
		let sectionObserver = null;
		const attachAnchorSpy = () => {
			if (sectionObserver) {
				sectionObserver.disconnect();
				sectionObserver = null;
			}
			const path = window.location.pathname || "/";
			if (path !== "/" && path !== "/index.html") {
				setActiveAnchor("");
				return;
			}
			const ids = [
				"latest",
				"discover",
				"selects"
			];
			sectionObserver = new IntersectionObserver((entries) => {
				const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
				if (visible[0]?.target?.id) setActiveAnchor(visible[0].target.id);
			}, {
				rootMargin: "-25% 0px -45% 0px",
				threshold: [
					.05,
					.25,
					.5
				]
			});
			ids.forEach((id) => {
				const el = document.getElementById(id);
				if (el) sectionObserver.observe(el);
			});
		};
		const syncRouteState = () => {
			const path = window.location.pathname || "/";
			setCurrentPath(path);
			setHeaderHidden(false);
			lastScrollY.current = window.scrollY || 0;
			const hash = window.location.hash ? window.location.hash.replace("#", "") : "";
			if ((path === "/" || path === "/index.html") && [
				"latest",
				"discover",
				"selects"
			].includes(hash)) setActiveAnchor(hash);
			attachAnchorSpy();
		};
		const onProgrammaticScroll = (ev) => {
			const detail = ev.detail;
			lockHeaderUntilRef.current = Date.now() + 900;
			if (typeof detail?.hideHeader === "boolean") setHeaderHidden(detail.hideHeader);
		};
		const readCrate = () => {
			try {
				const items = JSON.parse(localStorage.getItem("raga-crate") || "[]");
				setCrateCount(Array.isArray(items) ? items.length : 0);
			} catch {
				setCrateCount(0);
			}
		};
		syncRouteState();
		readCrate();
		window.addEventListener("raga-crate-updated", readCrate);
		window.addEventListener("octave-programmatic-scroll", onProgrammaticScroll);
		document.addEventListener("astro:page-load", syncRouteState);
		const onKey = (e) => {
			if ((e.key === "/" || (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
				e.preventDefault();
				setDrawerOpen((v) => !v);
			}
			if (e.key === "Escape") setDrawerOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => {
			if (sectionObserver) sectionObserver.disconnect();
			window.removeEventListener("keydown", onKey);
			window.removeEventListener("raga-crate-updated", readCrate);
			window.removeEventListener("octave-programmatic-scroll", onProgrammaticScroll);
			document.removeEventListener("astro:page-load", syncRouteState);
		};
	}, []);
	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		if (!q) return searchItems.slice(0, 6);
		return searchItems.filter((i) => i.title.toLowerCase().includes(q) || i.subtitle.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)).slice(0, 10);
	}, [query, searchItems]);
	const isDark = theme === "dark";
	const isLongformRoute = currentPath.startsWith("/story/") || currentPath.startsWith("/reviews/");
	const dockTabs = [
		{
			label: "MUSIC",
			anchorId: "latest",
			href: "/#latest",
			active: activeAnchor === "latest"
		},
		{
			label: "DISCOVER",
			anchorId: "discover",
			href: "/#discover",
			active: activeAnchor === "discover"
		},
		{
			label: "SELECTS",
			anchorId: "selects",
			href: "/#selects",
			active: activeAnchor === "selects"
		}
	];
	const handleDockAnchorClick = (e, anchorId) => {
		const el = document.getElementById(anchorId);
		if ((currentPath === "/" || currentPath === "/index.html") && el) {
			e.preventDefault();
			lockHeaderUntilRef.current = Date.now() + 950;
			setHeaderHidden(false);
			const headerHeight = headerRef.current ? headerRef.current.getBoundingClientRect().height : 64;
			const targetTop = el.getBoundingClientRect().top + window.scrollY - headerHeight;
			window.scrollTo({
				top: Math.max(0, targetTop),
				behavior: "smooth"
			});
			setActiveAnchor(anchorId);
			window.history.replaceState(null, "", `/#${anchorId}`);
		}
	};
	const scrollToTop = () => {
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	return /* @__PURE__ */ jsxs(MotionConfig, {
		reducedMotion: "user",
		children: [
			/* @__PURE__ */ jsxs(motion.header, {
				ref: headerRef,
				animate: { y: headerHidden ? "-100%" : "0%" },
				transition: {
					duration: .28,
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				className: "sticky top-0 z-50 border-b theme-border backdrop-blur-xl transition-colors",
				style: {
					backgroundColor: "var(--header-bg)",
					color: "var(--fg-primary)"
				},
				children: [/* @__PURE__ */ jsx("div", {
					className: "hidden border-b theme-border px-4 py-1.5 sm:block sm:px-6 lg:px-8",
					children: /* @__PURE__ */ jsxs("div", {
						className: "mx-auto flex max-w-7xl items-center justify-between font-mono text-[10px] tracking-[0.2em]",
						children: [/* @__PURE__ */ jsxs("span", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ jsx("span", { className: "inline-block h-1.5 w-1.5 rounded-full bg-[#ef0035]" }), /* @__PURE__ */ jsx("span", { children: SITE_CONFIG.positioning })]
						}), /* @__PURE__ */ jsx("span", {
							className: "theme-muted",
							children: SITE_CONFIG.location.toUpperCase()
						})]
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8",
					children: [
						/* @__PURE__ */ jsx("a", {
							href: "/",
							className: "shrink-0",
							children: /* @__PURE__ */ jsx(OctaveLogo, {
								tone: isDark ? "light" : "dark",
								size: "md"
							})
						}),
						/* @__PURE__ */ jsx("nav", {
							"aria-label": "Primary navigation",
							className: "hidden items-center gap-5 font-mono text-[11px] font-bold tracking-[0.12em] lg:flex",
							children: [
								{
									label: "MUSIC",
									href: "/music"
								},
								{
									label: "ARTISTS",
									href: "/artists"
								},
								{
									label: "CULTURE",
									href: "/culture"
								},
								{
									label: "REVIEWS",
									href: "/reviews"
								},
								{
									label: "INTERVIEWS",
									href: "/interviews"
								},
								{
									label: "PLAYLISTS",
									href: "/playlists"
								},
								{
									label: "THE ISSUE",
									href: "/issues"
								}
							].map((navItem) => {
								const isActive = currentPath.startsWith(navItem.href);
								return /* @__PURE__ */ jsxs("a", {
									href: navItem.href,
									className: `relative py-1 transition hover:text-[#ef0035] ${isActive ? "text-[#ef0035]" : ""}`,
									children: [navItem.label, isActive && /* @__PURE__ */ jsx(motion.span, {
										layoutId: "desktop-nav-underline",
										className: "absolute right-0 -bottom-0.5 left-0 h-[2px] bg-[#ef0035]",
										transition: {
											type: "spring",
											stiffness: 420,
											damping: 32
										}
									})]
								}, navItem.href);
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2 sm:gap-3",
							children: [
								/* @__PURE__ */ jsx("a", {
									href: "/discover",
									className: `hidden font-mono text-[11px] font-bold tracking-wider transition hover:text-[#ef0035] sm:inline-block ${currentPath.startsWith("/discover") ? "text-[#ef0035]" : ""}`,
									children: "DISCOVER"
								}),
								/* @__PURE__ */ jsxs("a", {
									href: "/crate",
									className: `hidden font-mono text-[11px] font-bold tracking-wider transition hover:text-[#ef0035] xl:inline-block ${currentPath.startsWith("/crate") ? "text-[#ef0035]" : ""}`,
									children: ["CRATE", crateCount > 0 ? ` [${crateCount}]` : ""]
								}),
								/* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: toggleTheme,
									"data-theme-toggle": true,
									"aria-label": isDark ? "Switch to Light Mode" : "Switch to Dark Mode",
									title: isDark ? "Switch to Light Mode" : "Switch to Dark Mode",
									className: `inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1.5 font-mono text-[10px] font-bold tracking-wider transition sm:px-3.5 ${isDark ? "border-white/30 bg-white/10 text-white hover:border-[#ef0035] hover:bg-[#ef0035] hover:text-white" : "border-black/25 bg-black/5 text-[#09090b] hover:border-[#ef0035] hover:bg-[#ef0035] hover:text-white"}`,
									children: [isDark ? /* @__PURE__ */ jsx(SunIcon, {}) : /* @__PURE__ */ jsx(MoonIcon, {}), /* @__PURE__ */ jsx("span", {
										className: "hidden xs:inline sm:inline",
										children: isDark ? "LIGHT" : "DARK"
									})]
								}),
								/* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => setDrawerOpen(true),
									"aria-label": "Open Search and Full Index Menu",
									className: `inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] transition sm:px-4 ${isDark ? "border-white bg-white text-[#09090b] hover:border-[#ef0035] hover:bg-[#ef0035] hover:text-white" : "border-black bg-[#09090b] text-white hover:border-[#ef0035] hover:bg-[#ef0035] hover:text-white"}`,
									children: [
										/* @__PURE__ */ jsx("span", {
											className: "sm:hidden",
											children: "MENU"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "hidden sm:inline",
											children: "SEARCH · MENU"
										}),
										/* @__PURE__ */ jsx("span", { className: "inline-block h-1.5 w-1.5 rounded-full bg-[#ef0035]" })
									]
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ jsx(AnimatePresence, { children: scrolledDeep && isLongformRoute && !drawerOpen && /* @__PURE__ */ jsxs(motion.button, {
				type: "button",
				onClick: scrollToTop,
				initial: {
					opacity: 0,
					y: 12,
					scale: .92
				},
				animate: {
					opacity: 1,
					y: 0,
					scale: 1
				},
				exit: {
					opacity: 0,
					y: 10,
					scale: .92
				},
				transition: { duration: .22 },
				"aria-label": "Scroll back to top",
				className: "fixed right-3 bottom-20 z-40 flex min-h-[34px] cursor-pointer items-center gap-2 rounded-full border theme-border bg-[var(--bg-surface)] px-3.5 font-mono text-[10px] font-bold tracking-wider text-[var(--fg-primary)] shadow-lg backdrop-blur-md sm:hidden",
				children: [/* @__PURE__ */ jsxs("span", {
					className: "text-[#ef0035]",
					children: [readPercent, "%"]
				}), /* @__PURE__ */ jsx("span", { children: "TOP ↑" })]
			}) }),
			/* @__PURE__ */ jsxs("nav", {
				"aria-label": "Mobile quick dock",
				className: `fixed right-3 bottom-3 left-3 z-40 overflow-hidden rounded-full border px-2.5 py-2 shadow-2xl backdrop-blur-xl sm:hidden ${isDark ? "border-white/20 bg-[#09090b]/95 text-white" : "border-black/15 bg-white/95 text-[#09090b]"}`,
				children: [/* @__PURE__ */ jsx(motion.span, {
					"aria-hidden": "true",
					style: { scaleX: smoothProgress },
					className: "pointer-events-none absolute top-0 right-4 left-4 h-[2px] origin-left bg-[#ef0035]"
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex items-center justify-between gap-1",
					children: [dockTabs.map((tab) => /* @__PURE__ */ jsxs("a", {
						href: tab.href,
						onClick: (e) => handleDockAnchorClick(e, tab.anchorId),
						className: "relative flex min-h-[40px] items-center px-3 font-mono text-[10px] font-bold tracking-wider",
						children: [tab.active && /* @__PURE__ */ jsx(motion.span, {
							layoutId: "mobile-dock-active",
							className: `absolute inset-0 rounded-full ${isDark ? "bg-white/15" : "bg-black/8"}`,
							transition: {
								type: "spring",
								stiffness: 420,
								damping: 32
							}
						}), /* @__PURE__ */ jsx("span", {
							className: `relative z-10 ${tab.active ? "text-[#ef0035]" : isDark ? "text-white" : "text-[#09090b]"}`,
							children: tab.label
						})]
					}, tab.href)), /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setDrawerOpen(true),
						className: "flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#ef0035] px-4 font-mono text-[10px] font-bold tracking-wider text-white transition active:scale-95",
						children: "MENU +"
					})]
				})]
			}),
			/* @__PURE__ */ jsx(AnimatePresence, { children: drawerOpen && /* @__PURE__ */ jsxs(motion.div, {
				initial: {
					opacity: 0,
					y: 28
				},
				animate: {
					opacity: 1,
					y: 0
				},
				exit: {
					opacity: 0,
					y: 24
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
				className: `fixed inset-0 z-[90] overflow-x-hidden overflow-y-auto ${isDark ? "bg-[#09090b] text-white" : "bg-white text-[#09090b]"}`,
				children: [/* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(239,0,53,0.22),transparent_58%)]" }), /* @__PURE__ */ jsxs("div", {
					className: "relative z-10 mx-auto flex min-h-full w-full min-w-0 max-w-6xl flex-col justify-between overflow-x-clip px-4 py-4 sm:px-8 sm:py-10",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "w-full min-w-0",
						children: [
							/* @__PURE__ */ jsxs(motion.div, {
								drag: "y",
								dragConstraints: {
									top: 0,
									bottom: 0
								},
								dragElastic: {
									top: 0,
									bottom: .45
								},
								onDragEnd: (_, info) => {
									if (info.offset.y > 75 || info.velocity.y > 420) setDrawerOpen(false);
								},
								className: "touch-pan-x pb-2",
								children: [/* @__PURE__ */ jsx("div", { className: `mx-auto mb-3 h-1 w-10 rounded-full sm:hidden ${isDark ? "bg-white/25" : "bg-black/20"}` }), /* @__PURE__ */ jsxs("div", {
									className: `flex items-center justify-between border-b pb-5 ${isDark ? "border-white/15" : "border-black/15"}`,
									children: [/* @__PURE__ */ jsx(OctaveLogo, {
										tone: isDark ? "light" : "dark",
										size: "md",
										showTagline: true
									}), /* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => setDrawerOpen(false),
										className: `min-h-[42px] cursor-pointer rounded-full border px-5 font-mono text-[11px] font-bold tracking-widest transition hover:border-[#ef0035] hover:bg-[#ef0035] hover:text-white ${isDark ? "border-white/35 text-white" : "border-black/35 text-[#09090b]"}`,
										children: "CLOSE ×"
									})]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: `mt-4 flex flex-wrap items-center justify-between gap-3 border-b pb-4 ${isDark ? "border-white/15" : "border-black/15"}`,
								children: [/* @__PURE__ */ jsx("span", {
									className: `font-mono text-[10px] font-bold tracking-[0.2em] ${isDark ? "text-white/60" : "text-black/60"}`,
									children: "EDITION THEME"
								}), /* @__PURE__ */ jsx("div", {
									className: `inline-flex rounded-full border p-1 ${isDark ? "border-white/20 bg-white/5" : "border-black/15 bg-black/5"}`,
									children: ["light", "dark"].map((opt) => {
										const active = theme === opt;
										return /* @__PURE__ */ jsxs("button", {
											type: "button",
											"aria-pressed": active,
											onClick: () => setTheme(opt),
											className: `inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 font-mono text-[10px] font-bold tracking-widest uppercase transition ${active ? "bg-[#ef0035] text-white shadow-sm" : isDark ? "text-white/75 hover:text-white" : "text-black/75 hover:text-black"}`,
											children: [opt === "light" ? /* @__PURE__ */ jsx(SunIcon, {}) : /* @__PURE__ */ jsx(MoonIcon, {}), /* @__PURE__ */ jsx("span", { children: opt })]
										}, opt);
									})
								})]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "mt-4",
								children: /* @__PURE__ */ jsx("input", {
									type: "search",
									autoFocus: true,
									value: query,
									onChange: (e) => setQuery(e.target.value),
									placeholder: "Search OCTAVE stories, artists, reviews, studio films, issues...",
									className: `min-h-[50px] w-full rounded-none border-b-2 bg-transparent px-1 py-3 font-display-octave text-xl focus:border-[#ef0035] focus:outline-none sm:text-2xl ${isDark ? "border-white/25 text-white placeholder-white/40" : "border-black/25 text-[#09090b] placeholder-black/40"}`
								})
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-8 grid w-full min-w-0 grid-cols-1 gap-10 lg:grid-cols-12",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "min-w-0 lg:col-span-6",
									children: [
										/* @__PURE__ */ jsx("div", {
											className: "font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]",
											children: "SECTIONS // EDITORIAL INDEX"
										}),
										/* @__PURE__ */ jsx("div", {
											className: `mt-3 divide-y border-y ${isDark ? "divide-white/10 border-white/15" : "divide-black/10 border-black/15"}`,
											children: MOBILE_EDITORIAL_NAV.map((item, i) => /* @__PURE__ */ jsxs(motion.a, {
												href: item.href,
												initial: {
													opacity: 0,
													x: -12
												},
												animate: {
													opacity: 1,
													x: 0
												},
												transition: {
													delay: Math.min(.24, i * .025),
													ease: [
														.16,
														1,
														.3,
														1
													]
												},
												onClick: () => setDrawerOpen(false),
												className: "group flex min-h-[52px] items-center justify-between py-2.5",
												children: [/* @__PURE__ */ jsxs("div", {
													className: "flex items-baseline gap-4",
													children: [/* @__PURE__ */ jsx("span", {
														className: `font-mono text-xs group-hover:text-[#ef0035] ${isDark ? "text-white/45" : "text-black/45"}`,
														children: item.num
													}), /* @__PURE__ */ jsx("span", {
														className: `font-display-octave text-3xl tracking-tight group-hover:translate-x-1.5 group-hover:text-[#ef0035] sm:text-4xl ${isDark ? "text-white" : "text-[#09090b]"}`,
														children: item.label
													})]
												}), /* @__PURE__ */ jsx("span", {
													className: `font-mono text-xs ${isDark ? "text-white/45 group-hover:text-white" : "text-black/45 group-hover:text-black"}`,
													children: "→"
												})]
											}, item.href))
										}),
										/* @__PURE__ */ jsx("div", {
											className: "mt-5 flex flex-wrap gap-2.5",
											children: [
												{
													label: "DISCOVER HUB",
													href: "/discover"
												},
												{
													label: `SAVED CRATE (${crateCount})`,
													href: "/crate"
												},
												{
													label: "TOP 10 CHARTS",
													href: "/top-10"
												},
												{
													label: "STUDIO FILMS",
													href: "/videos"
												},
												{
													label: "CONTACT & PITCH",
													href: "/contact"
												}
											].map((u) => /* @__PURE__ */ jsx("a", {
												href: u.href,
												onClick: () => setDrawerOpen(false),
												className: `min-h-[38px] inline-flex items-center rounded-full border px-4 py-1.5 font-mono text-[10px] font-bold tracking-wider transition hover:border-[#ef0035] hover:bg-[#ef0035] hover:text-white ${isDark ? "border-white/25 text-white" : "border-black/20 text-[#09090b]"}`,
												children: u.label
											}, u.href))
										})
									]
								}), /* @__PURE__ */ jsxs("div", {
									className: "min-w-0 lg:col-span-6",
									children: [/* @__PURE__ */ jsx("div", {
										className: `font-mono text-[10px] font-bold tracking-[0.22em] ${isDark ? "text-white/60" : "text-black/60"}`,
										children: query ? `MATCHES (${filtered.length})` : "FEATURED ARCHIVE ENTRIES"
									}), /* @__PURE__ */ jsx("div", {
										className: "mt-3 space-y-2",
										children: filtered.map((item) => /* @__PURE__ */ jsxs("a", {
											href: item.href,
											onClick: () => setDrawerOpen(false),
											className: `flex w-full min-w-0 items-center justify-between gap-3 border px-3.5 py-3 transition hover:border-[#ef0035] sm:px-4 ${isDark ? "border-white/15 bg-[#141418] text-white" : "border-black/15 bg-[#f4f4f6] text-[#09090b]"}`,
											children: [/* @__PURE__ */ jsxs("div", {
												className: "min-w-0 flex-1",
												children: [
													/* @__PURE__ */ jsx("span", {
														className: "font-mono text-[9px] font-bold tracking-[0.16em] text-[#ef0035]",
														children: item.category
													}),
													/* @__PURE__ */ jsx("div", {
														className: `mt-0.5 line-clamp-2 break-words text-sm leading-snug font-bold ${isDark ? "text-white" : "text-[#09090b]"}`,
														children: item.title
													}),
													/* @__PURE__ */ jsx("div", {
														className: `mt-0.5 truncate font-mono text-[11px] ${isDark ? "text-white/60" : "text-black/60"}`,
														children: item.subtitle
													})
												]
											}), /* @__PURE__ */ jsx("span", {
												className: "shrink-0 font-mono text-xs text-[#ef0035]",
												children: "→"
											})]
										}, item.href + item.title))
									})]
								})]
							})
						]
					}), /* @__PURE__ */ jsxs("div", {
						className: `mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-5 font-mono text-[10px] ${isDark ? "border-white/15 text-white/55" : "border-black/15 text-black/55"}`,
						children: [/* @__PURE__ */ jsxs("span", { children: [
							SITE_CONFIG.brandName,
							" · ",
							SITE_CONFIG.positioning
						] }), /* @__PURE__ */ jsx("span", { children: SITE_CONFIG.email })]
					})]
				})]
			}) })
		]
	});
}
// src/components/NewsletterSignup.tsx
function NewsletterSignup({ compact = false, surface = "auto" }) {
	const [email, setEmail] = useState("");
	const [status, setStatus] = useState("idle");
	const [msg, setMsg] = useState("");
	const submit = async (e) => {
		e.preventDefault();
		const clean = email.trim();
		if (!clean || !clean.includes("@")) {
			setStatus("error");
			setMsg("Enter a valid email address.");
			return;
		}
		setStatus("submitting");
		setMsg("");
		try {
			const res = await fetch(`${SITE_CONFIG.backendUrl}/api/public/subscribe`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					email: clean,
					source: "website"
				})
			});
			const data = await res.json().catch(() => ({}));
			if (res.ok) {
				localStorage.setItem("octave-newsletter-email", clean);
				setStatus("done");
				setMsg(`Confirmed — ${clean} is tuned in.`);
				setEmail("");
			} else {
				setStatus("error");
				setMsg(data?.error || "Could not subscribe. Check your email and try again.");
			}
		} catch {
			setStatus("error");
			setMsg("Network error. Please try again in a moment.");
		}
	};
	if (status === "done") return /* @__PURE__ */ jsxs("div", {
		className: "inline-flex min-h-[44px] flex-wrap items-center gap-3 border border-[#ef0035] bg-[#ef0035]/10 px-4 py-2 font-mono text-xs font-bold text-[#ef0035]",
		children: [
			/* @__PURE__ */ jsx("span", { children: "● IN FREQUENCY" }),
			/* @__PURE__ */ jsx("span", {
				className: surface === "dark" ? "text-white/90" : "text-[var(--fg-primary)]",
				children: msg
			}),
			/* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: () => {
					setStatus("idle");
					setMsg("");
				},
				className: "ml-1 underline underline-offset-4 hover:opacity-80",
				children: "Add another"
			})
		]
	});
	return /* @__PURE__ */ jsxs("form", {
		onSubmit: submit,
		className: `flex flex-col gap-2.5 ${compact ? "sm:flex-row" : "sm:flex-row sm:items-stretch"}`,
		children: [
			/* @__PURE__ */ jsx("input", {
				type: "email",
				required: true,
				value: email,
				onChange: (e) => setEmail(e.target.value),
				placeholder: "you@domain.com",
				"aria-label": "Email address for OCTAVE newsletter",
				className: `min-h-[46px] flex-1 border px-4 font-mono text-xs focus:border-[#ef0035] focus:outline-none ${surface === "dark" ? "border-white/25 bg-white/10 text-white placeholder-white/45" : "theme-input"}`
			}),
			/* @__PURE__ */ jsx("button", {
				type: "submit",
				disabled: status === "submitting",
				className: "min-h-[46px] shrink-0 cursor-pointer bg-[#ef0035] px-6 font-mono text-xs font-bold tracking-widest text-white transition hover:opacity-90 disabled:opacity-60",
				children: status === "submitting" ? "SYNCING..." : "SUBSCRIBE →"
			}),
			status === "error" && /* @__PURE__ */ jsx("p", {
				className: "font-mono text-xs text-[#ef0035]",
				children: msg
			})
		]
	});
}
// src/components/OctaveFooter.astro
var $$OctaveFooter = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<footer class="border-t theme-border theme-band pt-14 pb-24 sm:pb-10"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12"><div class="lg:col-span-4">${renderComponent($$result, "OctaveLogo", OctaveLogo, {
		"tone": "auto",
		"size": "lg",
		"showTagline": true
	})}<p class="mt-4 max-w-xs text-xs leading-relaxed theme-muted">International digital music &amp; culture magazine spotlighting artists, acoustic studios, fashion movements, and global sound culture.</p><div class="mt-5 flex flex-wrap gap-2">${SITE_CONFIG.socials.map((soc) => renderTemplate`<a${addAttribute(soc.href, "href")} target="_blank" rel="noreferrer" class="rounded-full border theme-border px-3 py-1 font-mono text-[10px] font-bold tracking-wider transition hover:border-[#ef0035] hover:bg-[#ef0035] hover:text-white">${soc.label.toUpperCase()} ↗</a>`)}</div></div><div class="lg:col-span-2"><div class="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">PUBLICATION</div><ul class="mt-3 space-y-2 text-xs font-medium theme-secondary"><li><a href="/discover" class="transition hover:text-[#ef0035]">Discover</a></li><li><a href="/music" class="transition hover:text-[#ef0035]">Music</a></li><li><a href="/artists" class="transition hover:text-[#ef0035]">Artists</a></li><li><a href="/reviews" class="transition hover:text-[#ef0035]">Reviews</a></li><li><a href="/interviews" class="transition hover:text-[#ef0035]">Interviews</a></li><li><a href="/culture" class="transition hover:text-[#ef0035]">Culture</a></li></ul></div><div class="lg:col-span-2"><div class="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">EDITIONS &amp; DESK</div><ul class="mt-3 space-y-2 text-xs font-medium theme-secondary"><li><a href="/playlists" class="transition hover:text-[#ef0035]">OCTAVE Selects</a></li><li><a href="/issues" class="transition hover:text-[#ef0035]">The Issue</a></li><li><a href="/about" class="transition hover:text-[#ef0035]">About OCTAVE</a></li><li><a href="/contact" class="transition hover:text-[#ef0035]">Contact</a></li><li><a href="/submit" class="transition hover:text-[#ef0035]">Editorial Submissions</a></li><li><a href="/top-10" class="transition hover:text-[#ef0035]">Top 10 Charts</a></li></ul></div><div class="lg:col-span-4"><div class="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">STAY IN FREQUENCY</div><p class="mt-2 text-xs theme-muted">Weekly dispatches, artist portraits, and edition releases straight to your inbox.</p><div class="mt-3">${renderComponent($$result, "NewsletterSignup", NewsletterSignup, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/NewsletterSignup.tsx",
		"client:component-export": "default"
	})}</div></div></div><div class="flex flex-col items-start justify-between gap-3 border-t theme-border pt-6 font-mono text-[10px] tracking-[0.14em] theme-muted sm:flex-row sm:items-center"><span>© 2026 ${SITE_CONFIG.brandName}. ${SITE_CONFIG.positioning}</span><span>${SITE_CONFIG.email.toUpperCase()} · ${SITE_CONFIG.location.toUpperCase()}</span></div></div></footer>`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/components/OctaveFooter.astro", void 0);
// src/lib/editorialData.ts
function mapWorkerArticleToUnified(raw) {
	const slug = String(raw.slug || raw.id || "");
	const kind = raw.kind === "review" ? "review" : "story";
	const category = String(raw.category || (kind === "review" ? "REVIEW" : "FEATURE")).toUpperCase();
	const bodyHtml = typeof raw.contentHtml === "string" ? raw.contentHtml : typeof raw.body === "string" ? raw.body : typeof raw.contentMarkdown === "string" ? raw.contentMarkdown : void 0;
	return {
		slug,
		href: kind === "review" ? `/reviews/${slug}` : `/story/${slug}`,
		kind,
		category,
		subCategory: raw.subCategory || (kind === "review" ? raw.format || "ALBUM" : void 0),
		title: String(raw.title || "Untitled Dispatch"),
		subheading: String(raw.subheading || raw.excerpt || raw.summary || ""),
		artist: raw.artist,
		label: raw.label,
		city: raw.city,
		author: String(raw.author || "OCTAVE Desk"),
		authorRole: raw.authorRole,
		publishDate: String(raw.publishDate || raw.publishedAt || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)),
		readTime: String(raw.readTime || "4 MIN READ"),
		heroImage: String(raw.heroImage || raw.cover || "/images/issue-cover.jpg"),
		atmosphereBg: String(raw.atmosphereBg || "#141414"),
		atmosphereInk: String(raw.atmosphereInk || "#ffffff"),
		score: typeof raw.score === "number" ? raw.score : void 0,
		essential: Boolean(raw.essential),
		format: raw.format,
		genre: raw.genre,
		bpm: typeof raw.bpm === "number" ? raw.bpm : void 0,
		pullQuote: raw.pullQuote,
		spotifyUrl: raw.spotifyUrl,
		embedVideoUrl: raw.embedVideoUrl,
		embedAudioUrl: raw.embedAudioUrl,
		artistSlug: raw.artistSlug,
		issueNumber: typeof raw.issueNumber === "number" ? raw.issueNumber : 2,
		featured: Boolean(raw.featured),
		trending: Boolean(raw.trending),
		relatedSlugs: Array.isArray(raw.relatedSlugs) ? raw.relatedSlugs : [],
		isDemo: Boolean(raw.isDemo),
		bodyHtml,
		galleryImages: Array.isArray(raw.galleryImages) ? raw.galleryImages : []
	};
}
async function fetchNoStore(url, timeoutMs = 4500) {
	return fetch(url, {
		cache: "no-store",
		signal: typeof AbortSignal !== "undefined" && "timeout" in AbortSignal ? AbortSignal.timeout(timeoutMs) : void 0
	});
}
async function fetchWorkerArticles(limit = 30, category) {
	try {
		const params = new URLSearchParams({ limit: String(limit) });
		if (category) params.set("category", category);
		const res = await fetchNoStore(`${SITE_CONFIG.backendUrl}/api/public/articles?${params.toString()}`);
		if (!res.ok) return [];
		const data = await res.json();
		if (!Array.isArray(data?.articles) || data.articles.length === 0) return [];
		return data.articles.map((item) => mapWorkerArticleToUnified(item)).filter((a) => Boolean(a.slug));
	} catch {
		return [];
	}
}
async function fetchWorkerArticleBySlug(slug) {
	try {
		const res = await fetchNoStore(`${SITE_CONFIG.backendUrl}/api/public/articles/${encodeURIComponent(slug)}`);
		if (!res.ok) return null;
		const data = await res.json();
		const raw = data?.article || data;
		if (!raw || !raw.slug) return null;
		return mapWorkerArticleToUnified(raw);
	} catch {
		return null;
	}
}
async function fetchWorkerSettings() {
	try {
		const res = await fetchNoStore(`${SITE_CONFIG.backendUrl}/api/public/settings`);
		if (res.ok) return await res.json();
		const fallback = await fetchNoStore(`${SITE_CONFIG.backendUrl}/api/public/site-config`);
		return fallback.ok ? await fallback.json() : null;
	} catch {
		return null;
	}
}
async function fetchWorkerArtists(tier, q) {
	const params = new URLSearchParams();
	if (tier) params.set("tier", tier);
	if (q) params.set("q", q);
	return fetchWorkerList(`/api/public/artists${params.toString() ? `?${params.toString()}` : ""}`, "artists");
}
async function fetchWorkerArtistBySlug(slug) {
	try {
		const res = await fetchNoStore(`${SITE_CONFIG.backendUrl}/api/public/artists/${encodeURIComponent(slug)}`);
		if (!res.ok) return null;
		const data = await res.json();
		return data?.artist || data || null;
	} catch {
		return null;
	}
}
async function fetchWorkerPlaylists() {
	return fetchWorkerList("/api/public/playlists", "playlists");
}
async function fetchWorkerIssues() {
	return fetchWorkerList("/api/public/issues", "issues");
}
async function fetchWorkerTop10() {
	try {
		const res = await fetchNoStore(`${SITE_CONFIG.backendUrl}/api/public/top-10`);
		if (!res.ok) return [];
		const data = await res.json();
		if (Array.isArray(data?.entries)) return data.entries;
		if (Array.isArray(data?.issues)) return data.issues;
		return [];
	} catch {
		return [];
	}
}
async function fetchWorkerReviews() {
	return fetchWorkerList("/api/public/reviews", "reviews");
}
async function fetchWorkerVideos() {
	return fetchWorkerList("/api/public/videos", "videos");
}
async function fetchWorkerClubs() {
	try {
		const res = await fetchNoStore(`${SITE_CONFIG.backendUrl}/api/public/clubs`);
		if (!res.ok) return {
			rooms: [],
			events: []
		};
		const data = await res.json();
		return {
			rooms: Array.isArray(data?.rooms) ? data.rooms : [],
			events: Array.isArray(data?.events) ? data.events : []
		};
	} catch {
		return {
			rooms: [],
			events: []
		};
	}
}
async function getAllEditorialItems(limit = 30) {
	return (await fetchWorkerArticles(limit)).sort((a, b) => b.publishDate.localeCompare(a.publishDate));
}
async function fetchWorkerList(endpoint, key) {
	try {
		const res = await fetchNoStore(`${SITE_CONFIG.backendUrl}${endpoint}`);
		if (!res.ok) return [];
		const list = (await res.json())?.[key];
		return Array.isArray(list) ? list : [];
	} catch {
		return [];
	}
}
// src/layouts/OctaveLayout.astro
createAstro("https://astro.build");
var $$OctaveLayout = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$OctaveLayout;
	const { title = `${SITE_CONFIG.brandName} — ${SITE_CONFIG.positioning}`, description = SITE_CONFIG.tagline, ogImage = "/images/issue-cover.jpg", ogType = "website", jsonLd, darkHeader = false, editorialItems: passedEditorialItems, artists: passedArtists } = Astro.props;
	if (Astro.response) Astro.response.headers.set("Cache-Control", "public, s-maxage=15, stale-while-revalidate=60");
	const canonicalUrl = Astro.url?.href || `https://${SITE_CONFIG.domain}/`;
	const [editorialItems, artists] = await Promise.all([passedEditorialItems ? Promise.resolve(passedEditorialItems) : getAllEditorialItems(20), passedArtists ? Promise.resolve(passedArtists) : fetchWorkerArtists()]);
	const searchItems = [...editorialItems.map((item) => ({
		title: item.artist ? `${item.artist} — ${item.title}` : item.title,
		subtitle: `${item.category}${item.score ? ` · ${item.score.toFixed(1)}/10` : ""} · ${item.readTime}`,
		category: item.category,
		href: item.href
	})), ...artists.map((a) => ({
		title: a.name,
		subtitle: `${a.location || ""} · ${Array.isArray(a.genres) ? a.genres.join(", ") : ""}`,
		category: "ARTIST",
		href: `/artists/${a.slug || a.id}`
	}))];
	const orgSchema = jsonLd || {
		"@context": "https://schema.org",
		"@type": "Organization",
		name: SITE_CONFIG.brandName,
		url: `https://${SITE_CONFIG.domain}`,
		slogan: SITE_CONFIG.positioning,
		description: SITE_CONFIG.tagline
	};
	return renderTemplate`<html lang="en" data-theme="dark"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><link rel="preconnect"${addAttribute(SITE_CONFIG.backendUrl, "href")} crossorigin><link rel="dns-prefetch"${addAttribute(SITE_CONFIG.backendUrl, "href")}><script>
      (() => {
        const readTheme = () => {
          try {
            const saved = localStorage.getItem('octave-theme');
            if (saved === 'light' || saved === 'dark') return saved;
          } catch {}
          return 'dark';
        };
        const apply = (doc, t) => {
          doc.documentElement.setAttribute('data-theme', t);
          doc.documentElement.style.colorScheme = t;
        };
        apply(document, readTheme());
        if (!window.__octaveThemeSwapBound) {
          window.__octaveThemeSwapBound = true;
          document.addEventListener('astro:before-swap', (ev) => {
            if (ev && ev.newDocument) apply(ev.newDocument, readTheme());
          });
          document.addEventListener('astro:after-swap', () => {
            apply(document, readTheme());
          });
        }
      })();
    <\/script><title>${title}</title><meta name="description"${addAttribute(description, "content")}><link rel="canonical"${addAttribute(canonicalUrl, "href")}><!-- Open Graph / Social SEO --><meta property="og:site_name"${addAttribute(SITE_CONFIG.brandName, "content")}><meta property="og:title"${addAttribute(title, "content")}><meta property="og:description"${addAttribute(description, "content")}><meta property="og:type"${addAttribute(ogType, "content")}><meta property="og:url"${addAttribute(canonicalUrl, "content")}><meta property="og:image"${addAttribute(ogImage, "content")}><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"${addAttribute(title, "content")}><meta name="twitter:description"${addAttribute(description, "content")}><meta name="twitter:image"${addAttribute(ogImage, "content")}><script type="application/ld+json">${unescapeHTML(JSON.stringify(orgSchema))}<\/script><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&family=Syne:wght@700;800&display=swap" rel="stylesheet">${renderComponent($$result, "ClientRouter", $$ClientRouter, {})}${renderHead($$result)}</head><body class="theme-page selection:bg-[#ef0035] selection:text-white">${renderComponent($$result, "TopNav", TopNav, {
		"client:load": true,
		"searchItems": searchItems,
		"darkHeader": darkHeader,
		"data-astro-transition-persist": "top-nav",
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/TopNav.tsx",
		"client:component-export": "default"
	})}<main class="pb-20 sm:pb-0"${addAttribute(darkHeader ? "dark" : "light", "data-header-tone")}>${renderSlot($$result, $$slots["default"])}</main>${renderComponent($$result, "OctaveFooter", $$OctaveFooter, {})}<script>
      (() => {
        if (window.__octaveMotionInit) return;
        window.__octaveMotionInit = true;

        let cleanupCurrent = null;

        const initPageMotion = () => {
          if (typeof cleanupCurrent === 'function') {
            cleanupCurrent();
            cleanupCurrent = null;
          }

          const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          const disposes = [];

          // 1. Shutter & editorial reveals (only hide elements currently below the fold when no #hash jump)
          const hashId = window.location.hash ? window.location.hash.replace('#', '') : '';
          const hashTarget = hashId ? document.getElementById(hashId) : null;
          if (hashTarget) {
            hashTarget.querySelectorAll('[data-reveal]').forEach((el) => el.removeAttribute('data-reveal-state'));
          }

          const reveals = Array.from(document.querySelectorAll('[data-reveal]'));
          if (!reduced && !hashTarget && reveals.length > 0 && 'IntersectionObserver' in window) {
            const viewH = window.innerHeight || 844;
            const pending = [];
            reveals.forEach((el) => {
              const rect = el.getBoundingClientRect();
              if (rect.top > viewH * 0.96) {
                el.setAttribute('data-reveal-state', 'hidden');
                pending.push(el);
              } else {
                el.removeAttribute('data-reveal-state');
              }
            });

            if (pending.length > 0) {
              const revealEl = (el) => {
                const delay = Number(el.getAttribute('data-reveal-delay') || '0');
                if (delay > 0) {
                  el.style.transitionDelay = \`\${delay}ms\`;
                }
                el.removeAttribute('data-reveal-state');
              };

              const io = new IntersectionObserver(
                (entries) => {
                  entries.forEach((entry) => {
                    if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.96) {
                      revealEl(entry.target);
                      io.unobserve(entry.target);
                    }
                  });
                },
                { rootMargin: '0px 0px -32px 0px', threshold: 0.02 },
              );
              pending.forEach((el) => io.observe(el));

              // Safety sweep on scroll/resize so deep anchors or fast flicks never miss
              const sweepReveals = () => {
                const vh = window.innerHeight || 844;
                document.querySelectorAll('[data-reveal-state="hidden"]').forEach((el) => {
                  const r = el.getBoundingClientRect();
                  if (r.top <= vh * 0.98) {
                    revealEl(el);
                    io.unobserve(el);
                  }
                });
              };
              window.addEventListener('scroll', sweepReveals, { passive: true });
              window.addEventListener('resize', sweepReveals, { passive: true });
              disposes.push(() => {
                io.disconnect();
                window.removeEventListener('scroll', sweepReveals);
                window.removeEventListener('resize', sweepReveals);
              });
            }
          } else {
            reveals.forEach((el) => el.removeAttribute('data-reveal-state'));
          }

          // 2. Contained GPU parallax elements ([data-parallax="24"])
          const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
          if (!reduced && parallaxEls.length > 0) {
            let rafId = 0;
            const updateParallax = () => {
              rafId = 0;
              const vh = window.innerHeight || 844;
              const isPhone = window.innerWidth < 640;
              const damp = isPhone ? 0.5 : 1;

              for (let i = 0; i < parallaxEls.length; i++) {
                const el = parallaxEls[i];
                const rect = el.getBoundingClientRect();
                if (rect.bottom < -120 || rect.top > vh + 120) continue;

                const center = rect.top + rect.height * 0.5;
                const progress = Math.max(-1, Math.min(1, (center - vh * 0.5) / (vh * 0.65)));
                const speed = Number(el.getAttribute('data-parallax') || '20') * damp;
                const baseScale = el.getAttribute('data-parallax-scale');
                const ty = (progress * speed).toFixed(2);

                if (baseScale) {
                  const sc = Math.max(1.1, Number(baseScale) - Math.abs(progress) * 0.04).toFixed(3);
                  el.style.transform = \`translate3d(0, \${ty}px, 0) scale(\${sc})\`;
                } else {
                  el.style.transform = \`translate3d(0, \${ty}px, 0)\`;
                }
              }
            };

            const onScrollParallax = () => {
              if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
            };
            updateParallax();
            window.addEventListener('scroll', onScrollParallax, { passive: true });
            window.addEventListener('resize', onScrollParallax, { passive: true });
            disposes.push(() => {
              if (rafId) window.cancelAnimationFrame(rafId);
              window.removeEventListener('scroll', onScrollParallax);
              window.removeEventListener('resize', onScrollParallax);
            });
          }

          // 3. Mobile horizontal track scrub counter & progress bar ([data-discover-track])
          const track = document.querySelector('[data-discover-track]');
          const bar = document.querySelector('[data-discover-bar]');
          const counter = document.querySelector('[data-discover-counter]');
          if (track && bar) {
            const totalCards = track.querySelectorAll('a').length || 6;
            const syncTrack = () => {
              const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
              const ratio = Math.min(1, Math.max(0, track.scrollLeft / maxScroll));
              bar.style.transform = \`scaleX(\${Math.max(0.16, ratio).toFixed(3)})\`;
              if (counter) {
                const idx = Math.min(totalCards, Math.max(1, Math.round(ratio * (totalCards - 1)) + 1));
                counter.textContent = \`0\${idx} / 0\${totalCards}\`;
              }
            };
            syncTrack();
            track.addEventListener('scroll', syncTrack, { passive: true });
            window.addEventListener('resize', syncTrack, { passive: true });
            disposes.push(() => {
              track.removeEventListener('scroll', syncTrack);
              window.removeEventListener('resize', syncTrack);
            });
          }

          // 4. Shared cover-photo morph marker for ClientRouter View Transitions
          const onMorphClick = (ev) => {
            const target = ev.target instanceof Element ? ev.target.closest('a[data-morph-card]') : null;
            if (!target) return;
            document.querySelectorAll('[data-morph-active]').forEach((img) => {
              img.style.viewTransitionName = '';
              img.removeAttribute('data-morph-active');
            });
            const img = target.querySelector('img');
            if (img && !document.querySelector('.morph-target-hero')) {
              img.style.viewTransitionName = 'octave-morph-media';
              img.setAttribute('data-morph-active', 'true');
            }
          };
          document.addEventListener('click', onMorphClick, true);
          disposes.push(() => document.removeEventListener('click', onMorphClick, true));

          cleanupCurrent = () => disposes.forEach((fn) => fn());
        };

        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', initPageMotion, { once: true });
        } else {
          initPageMotion();
        }
        document.addEventListener('astro:page-load', initPageMotion);
      })();
    <\/script></body></html>`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/layouts/OctaveLayout.astro", void 0);
export { fetchWorkerClubs as a, fetchWorkerReviews as c, fetchWorkerVideos as d, getAllEditorialItems as f, renderScript as g, OctaveLogo as h, fetchWorkerArtists as i, fetchWorkerSettings as l, useOctaveTheme as m, fetchWorkerArticleBySlug as n, fetchWorkerIssues as o, NewsletterSignup as p, fetchWorkerArtistBySlug as r, fetchWorkerPlaylists as s, $$OctaveLayout as t, fetchWorkerTop10 as u };

import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { b as renderTemplate, f as renderComponent, k as unescapeHTML, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import { t as createAstro } from "./compiler_BqvHDFLe.mjs";
import { f as getAllEditorialItems, n as fetchWorkerArticleBySlug, t as $$OctaveLayout } from "./OctaveLayout_D-YzYDpY.mjs";
import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring, useTransform } from "motion/react";
import { n as isInCrate, r as toggleCrateItem } from "./crateStore_I9LIuV66.mjs";
import { n as RelatedStoriesStrip, t as PullQuoteBlock } from "./EditorialCards_Dklopl7X.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
// src/components/StoryArticleReader.tsx
function StoryArticleReader({ article, related = [], galleryImages = [], children }) {
	const [inCrate, setInCrate] = useState(false);
	const [copied, setCopied] = useState(false);
	const headerRef = useRef(null);
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, {
		stiffness: 200,
		damping: 30,
		restDelta: .001
	});
	const { scrollYProgress: headerProgress } = useScroll({
		target: headerRef,
		offset: ["start start", "end start"]
	});
	const bgY = useTransform(headerProgress, [0, 1], ["0px", "42px"]);
	const photoY = useTransform(headerProgress, [0, 1], ["0px", "-20px"]);
	useEffect(() => {
		setInCrate(isInCrate(`story-${article.slug}`));
	}, [article.slug]);
	const shareArticle = async () => {
		const url = window.location.href;
		if (navigator.share) try {
			await navigator.share({
				title: article.title,
				text: article.subheading,
				url
			});
			return;
		} catch {}
		try {
			await navigator.clipboard.writeText(url);
			setCopied(true);
			setTimeout(() => setCopied(false), 2e3);
		} catch {}
	};
	return /* @__PURE__ */ jsx(MotionConfig, {
		reducedMotion: "user",
		children: /* @__PURE__ */ jsxs("div", {
			className: "theme-page",
			children: [
				/* @__PURE__ */ jsx(motion.div, {
					style: { scaleX },
					className: "fixed top-0 right-0 left-0 z-[70] h-[3px] origin-left bg-[#ef0035]"
				}),
				/* @__PURE__ */ jsxs("header", {
					ref: headerRef,
					className: "relative overflow-hidden text-white",
					style: { backgroundColor: article.atmosphereBg || "#111111" },
					children: [
						/* @__PURE__ */ jsx(motion.div, {
							style: { y: bgY },
							className: "pointer-events-none absolute inset-0 opacity-25 will-change-transform",
							children: /* @__PURE__ */ jsx("img", {
								src: article.heroImage,
								alt: "",
								className: "h-full w-full scale-115 object-cover blur-3xl"
							})
						}),
						/* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/60" }),
						/* @__PURE__ */ jsxs("div", {
							className: "relative z-10 mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12 lg:px-8",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4 font-mono text-[10px]",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap items-center gap-2.5",
									children: [
										/* @__PURE__ */ jsx("a", {
											href: "/discover",
											className: "font-bold text-white/80 hover:text-[#ef0035]",
											children: "← DISCOVER"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "bg-[#ef0035] px-2.5 py-0.5 font-bold tracking-widest text-white",
											children: article.category
										}),
										article.subCategory && /* @__PURE__ */ jsx("span", {
											className: "opacity-75",
											children: article.subCategory
										}),
										article.isDemo && /* @__PURE__ */ jsx("span", {
											className: "border border-white/30 px-2 py-0.5 text-white/75",
											children: "DEMO EDITORIAL SPECIMEN"
										})
									]
								}), /* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: shareArticle,
										className: "min-h-[34px] cursor-pointer border border-white/30 px-3 font-bold tracking-wider text-white hover:border-[#ef0035] hover:bg-[#ef0035]",
										children: copied ? "LINK COPIED ✓" : "SHARE ↗"
									}), /* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => setInCrate(toggleCrateItem({
											id: `story-${article.slug}`,
											type: "review",
											title: article.title,
											subtitle: `${article.category} · ${article.author}`,
											cover: article.heroImage,
											href: article.href
										})),
										className: `min-h-[34px] cursor-pointer px-3 font-bold tracking-wider transition ${inCrate ? "bg-[#ef0035] text-white" : "bg-white text-black hover:bg-[#ef0035] hover:text-white"}`,
										children: inCrate ? "SAVED ✓" : "+ CRATE"
									})]
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "mt-8 grid items-end gap-8 lg:grid-cols-12",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "min-w-0 lg:col-span-7",
									children: [
										/* @__PURE__ */ jsx("h1", {
											className: "font-display-octave text-[clamp(1.8rem,3.8vw,3.45rem)] leading-[0.95]",
											children: article.title
										}),
										/* @__PURE__ */ jsx("p", {
											className: "mt-4 max-w-2xl font-editorial text-xl leading-snug text-white/85 sm:text-2xl",
											children: article.subheading
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "mt-6 flex flex-wrap items-center gap-4 border-t border-white/15 pt-4 font-mono text-[11px] text-white/75",
											children: [
												/* @__PURE__ */ jsxs("span", { children: ["BY ", /* @__PURE__ */ jsx("strong", {
													className: "text-white",
													children: article.author.toUpperCase()
												})] }),
												/* @__PURE__ */ jsx("span", { children: "·" }),
												/* @__PURE__ */ jsx("span", { children: article.publishDate }),
												/* @__PURE__ */ jsx("span", { children: "·" }),
												/* @__PURE__ */ jsx("span", { children: article.readTime })
											]
										})
									]
								}), /* @__PURE__ */ jsx(motion.div, {
									style: { y: photoY },
									className: "lg:col-span-5 will-change-transform",
									children: /* @__PURE__ */ jsx("div", {
										className: "overflow-hidden border border-white/25 bg-black",
										children: /* @__PURE__ */ jsx("img", {
											src: article.heroImage,
											alt: article.title,
											className: "morph-target-hero aspect-[4/3] w-full object-cover"
										})
									})
								})]
							})]
						})
					]
				}),
				/* @__PURE__ */ jsxs("article", {
					className: "mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "editorial-essay space-y-6 font-serif text-lg leading-[1.82] sm:text-[1.2rem]",
							children
						}),
						article.pullQuote && /* @__PURE__ */ jsx(PullQuoteBlock, { quote: article.pullQuote }),
						article.artistSlug && /* @__PURE__ */ jsxs("div", {
							className: "my-8 flex flex-wrap items-center justify-between gap-4 border theme-card-elevated p-5",
							children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
								className: "font-mono text-[10px] font-bold tracking-widest text-[#ef0035]",
								children: "FEATURED ARTIST DOSSIER"
							}), /* @__PURE__ */ jsx("div", {
								className: "font-display-octave mt-1 text-2xl",
								children: "EXPLORE ARTIST PROFILE"
							})] }), /* @__PURE__ */ jsx("a", {
								href: `/artists/${article.artistSlug}`,
								className: "theme-btn-contrast min-h-[42px] inline-flex items-center px-5 font-mono text-xs font-bold tracking-wider transition",
								children: "VIEW PROFILE →"
							})]
						}),
						galleryImages.length > 0 && /* @__PURE__ */ jsx("div", {
							className: "mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2",
							children: galleryImages.map((img, i) => /* @__PURE__ */ jsx(motion.div, {
								initial: {
									opacity: 0,
									y: 18
								},
								whileInView: {
									opacity: 1,
									y: 0
								},
								viewport: {
									once: true,
									amount: .15
								},
								transition: {
									duration: .55,
									delay: i * .08,
									ease: [
										.16,
										1,
										.3,
										1
									]
								},
								className: "overflow-hidden border theme-border bg-black/10",
								children: /* @__PURE__ */ jsx("img", {
									src: img,
									alt: `${article.title} plate ${i + 1}`,
									className: "aspect-[4/3] w-full object-cover",
									loading: "lazy"
								})
							}, img + i))
						})
					]
				}),
				/* @__PURE__ */ jsx(RelatedStoriesStrip, { items: related })
			]
		})
	});
}
// src/pages/story/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { slug = "" } = Astro.params;
	const resolvedWorker = slug ? await fetchWorkerArticleBySlug(slug) : null;
	if (!resolvedWorker) return Astro.redirect("/404", 404);
	const allItems = await getAllEditorialItems();
	const article = resolvedWorker;
	const related = allItems.filter((i) => i.slug !== article.slug && (article.relatedSlugs.includes(i.slug) || i.category === article.category)).slice(0, 3);
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "NewsArticle",
		headline: article.title,
		description: article.subheading,
		datePublished: article.publishDate,
		image: article.heroImage,
		author: {
			"@type": "Person",
			name: article.author
		},
		publisher: {
			"@type": "Organization",
			name: SITE_CONFIG.brandName
		}
	};
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, {
		"title": `${article.title} | ${SITE_CONFIG.brandName}`,
		"description": article.subheading,
		"ogImage": article.heroImage,
		"ogType": "article",
		"jsonLd": jsonLd,
		"darkHeader": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "StoryArticleReader", StoryArticleReader, {
		"client:load": true,
		"article": article,
		"related": related,
		"galleryImages": resolvedWorker?.galleryImages || [],
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/StoryArticleReader.tsx",
		"client:component-export": "default"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div>${unescapeHTML(resolvedWorker?.bodyHtml || `<p>${article.subheading}</p>`)}</div>` })}` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/story/[slug].astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/story/[slug].astro";
var $$url = "/story/[slug]";
// \0virtual:astro:page:src/pages/story/[slug]@_@astro
var page = () => _slug__exports;
export { page };

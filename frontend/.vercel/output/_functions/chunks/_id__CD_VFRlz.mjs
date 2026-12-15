import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { b as renderTemplate, f as renderComponent, k as unescapeHTML, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import { t as createAstro } from "./compiler_BqvHDFLe.mjs";
import { n as getEntry, r as render } from "./_astro_content_BLVGHTPw.mjs";
import { n as fetchWorkerArticleBySlug, t as $$OctaveLayout } from "./OctaveLayout_D-YzYDpY.mjs";
import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring, useTransform } from "motion/react";
import { n as isInCrate, r as toggleCrateItem } from "./crateStore_I9LIuV66.mjs";
import { i as ScoreDial } from "./OctavePrimitives_pIoF_lvy.mjs";
import { t as PullQuoteBlock } from "./EditorialCards_Dklopl7X.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
// src/components/ReviewReader.tsx
function ReviewReader({ id, title, artist, label, city, format = "ALBUM", releaseDate, score, essential, genre, ragaMood, bpm, cover, author, readTime, excerpt, spotifyUrl, atmosphereBg = "#141414", isDemo = true, keyMoments, splitVerdict, tracklist, children }) {
	const [deepRead, setDeepRead] = useState(false);
	const [inCrate, setInCrate] = useState(false);
	const [copied, setCopied] = useState(false);
	const heroRef = useRef(null);
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, {
		stiffness: 200,
		damping: 30,
		restDelta: .001
	});
	const { scrollYProgress: heroScroll } = useScroll({
		target: heroRef,
		offset: ["start start", "end start"]
	});
	const bgY = useTransform(heroScroll, [0, 1], ["0px", "38px"]);
	const coverY = useTransform(heroScroll, [0, 1], ["0px", "-18px"]);
	useEffect(() => {
		setInCrate(isInCrate(`review-${id}`));
	}, [id]);
	const share = async () => {
		const url = window.location.href;
		if (navigator.share) try {
			await navigator.share({
				title: `${artist} — ${title}`,
				text: excerpt,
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
				/* @__PURE__ */ jsx("div", {
					className: "border-b theme-border theme-page px-4 py-3 sm:px-6 lg:px-8",
					children: /* @__PURE__ */ jsxs("div", {
						className: "mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [
								/* @__PURE__ */ jsx("a", {
									href: "/reviews",
									className: "font-mono text-xs font-bold text-[#ef0035] hover:underline",
									children: "← REVIEWS"
								}),
								/* @__PURE__ */ jsxs("span", {
									className: "font-mono text-[10px] theme-muted",
									children: [
										format,
										" · ",
										readTime
									]
								}),
								isDemo && /* @__PURE__ */ jsx("span", {
									className: "border theme-border px-2 py-0.5 font-mono text-[9px] font-bold theme-muted",
									children: "SPECIMEN REVIEW"
								})
							]
						}), /* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								spotifyUrl && /* @__PURE__ */ jsx("a", {
									href: spotifyUrl,
									target: "_blank",
									rel: "noreferrer",
									className: "theme-btn-contrast min-h-[36px] inline-flex items-center px-3.5 py-1.5 font-mono text-[10px] font-bold transition",
									children: "SPOTIFY ↗"
								}),
								/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: share,
									className: "min-h-[36px] cursor-pointer border theme-card px-3 py-1.5 font-mono text-[10px] font-bold hover:border-[var(--border-strong)]",
									children: copied ? "COPIED ✓" : "SHARE ↗"
								}),
								/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => setInCrate(toggleCrateItem({
										id: `review-${id}`,
										type: "review",
										title: `${artist} — ${title}`,
										subtitle: `${score.toFixed(1)}/10 · ${ragaMood}`,
										cover,
										href: `/reviews/${id}`,
										spotifyUrl
									})),
									className: `min-h-[36px] cursor-pointer border px-3.5 py-1.5 font-mono text-[10px] font-bold transition ${inCrate ? "border-[#ef0035] bg-[#ef0035] text-white" : "theme-card hover:border-[var(--border-strong)]"}`,
									children: inCrate ? "IN CRATE ✓" : "+ CRATE"
								}),
								/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => setDeepRead((d) => !d),
									className: "min-h-[36px] cursor-pointer border theme-border-strong theme-btn-outline px-3.5 py-1.5 font-mono text-[10px] font-bold transition",
									children: deepRead ? "FULL VIEW" : "DEEP READ"
								})
							]
						})]
					})
				}),
				!deepRead && /* @__PURE__ */ jsxs("header", {
					ref: heroRef,
					className: "relative overflow-hidden text-white",
					style: { backgroundColor: atmosphereBg },
					children: [
						/* @__PURE__ */ jsx(motion.div, {
							style: { y: bgY },
							className: "pointer-events-none absolute inset-0 opacity-25 will-change-transform",
							children: /* @__PURE__ */ jsx("img", {
								src: cover,
								alt: "",
								className: "h-full w-full scale-115 object-cover blur-3xl"
							})
						}),
						/* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/60" }),
						/* @__PURE__ */ jsx("div", {
							className: "relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8",
							children: /* @__PURE__ */ jsxs("div", {
								className: "grid items-center gap-8 md:grid-cols-12",
								children: [/* @__PURE__ */ jsx(motion.div, {
									style: { y: coverY },
									className: "md:col-span-5 will-change-transform",
									children: /* @__PURE__ */ jsx("div", {
										className: "overflow-hidden border border-white/25 bg-black p-1.5",
										children: /* @__PURE__ */ jsx("img", {
											src: cover,
											alt: `${artist} - ${title}`,
											className: "morph-target-hero aspect-[4/3] w-full object-cover"
										})
									})
								}), /* @__PURE__ */ jsxs("div", {
									className: "min-w-0 md:col-span-7",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "flex flex-wrap items-center gap-3",
											children: [
												/* @__PURE__ */ jsx("div", {
													className: "rounded-full bg-white p-1",
													children: /* @__PURE__ */ jsx(ScoreDial, {
														score,
														size: 48,
														tone: "dark"
													})
												}),
												essential && /* @__PURE__ */ jsx("span", {
													className: "bg-[#ef0035] px-3 py-1 font-mono text-[10px] font-bold tracking-widest text-white",
													children: "★ OCTAVE ESSENTIAL"
												}),
												/* @__PURE__ */ jsx("span", {
													className: "font-mono text-[11px] font-bold text-white/80",
													children: genre.toUpperCase()
												})
											]
										}),
										/* @__PURE__ */ jsx("h1", {
											className: "font-display-octave mt-4 text-[clamp(1.95rem,4.3vw,3.9rem)] leading-[0.94]",
											children: title
										}),
										/* @__PURE__ */ jsx("div", {
											className: "mt-2 font-mono text-sm font-bold text-[#ef0035] sm:text-base",
											children: artist
										}),
										/* @__PURE__ */ jsx("p", {
											className: "mt-4 max-w-2xl font-editorial text-lg leading-relaxed text-white/85 sm:text-xl",
											children: excerpt
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-4 font-mono text-[11px] sm:grid-cols-4",
											children: [
												/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
													className: "text-white/55",
													children: "CRITIC"
												}), /* @__PURE__ */ jsx("div", {
													className: "font-bold",
													children: author
												})] }),
												/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
													className: "text-white/55",
													children: "ORIGIN / LABEL"
												}), /* @__PURE__ */ jsx("div", {
													className: "font-bold",
													children: city || label
												})] }),
												/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
													className: "text-white/55",
													children: "RELEASED"
												}), /* @__PURE__ */ jsx("div", {
													className: "font-bold",
													children: releaseDate
												})] }),
												/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
													className: "text-white/55",
													children: "TEMPO"
												}), /* @__PURE__ */ jsxs("div", {
													className: "font-bold",
													children: [bpm, " BPM"]
												})] })
											]
										})
									]
								})]
							})
						})
					]
				}),
				/* @__PURE__ */ jsx("section", {
					className: "mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8",
					children: /* @__PURE__ */ jsxs("div", {
						className: deepRead ? "mx-auto max-w-[64ch]" : "grid gap-10 lg:grid-cols-12",
						children: [/* @__PURE__ */ jsxs("article", {
							className: `editorial-essay ${deepRead ? "font-serif text-lg leading-[1.85] sm:text-xl" : "lg:col-span-7 font-serif text-base leading-[1.82] sm:text-lg"} space-y-5`,
							children: [
								deepRead && /* @__PURE__ */ jsxs("header", {
									className: "mb-8 border-b theme-border pb-6 font-sans",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "font-mono text-xs font-bold text-[#ef0035]",
										children: [
											artist,
											" · ",
											score.toFixed(1),
											"/10 · BY ",
											author
										]
									}), /* @__PURE__ */ jsx("h1", {
										className: "font-display-octave mt-2 text-4xl sm:text-5xl",
										children: title
									})]
								}),
								children,
								splitVerdict && /* @__PURE__ */ jsx(PullQuoteBlock, { quote: splitVerdict.proTake })
							]
						}), !deepRead && /* @__PURE__ */ jsxs("aside", {
							className: "space-y-6 lg:col-span-5",
							children: [
								keyMoments.length > 0 && /* @__PURE__ */ jsxs("div", {
									className: "border theme-subtle theme-border p-5 sm:p-6",
									children: [/* @__PURE__ */ jsx("div", {
										className: "font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]",
										children: "SIGNAL TIMESTAMPS // LISTEN FOR"
									}), /* @__PURE__ */ jsx("div", {
										className: "mt-4 space-y-3",
										children: keyMoments.map((km) => /* @__PURE__ */ jsxs("div", {
											className: "border theme-card p-3.5",
											children: [
												/* @__PURE__ */ jsx("div", {
													className: "font-mono text-[10px] font-bold text-[#ef0035]",
													children: km.time
												}),
												/* @__PURE__ */ jsx("div", {
													className: "mt-1 text-xs font-bold uppercase tracking-wide",
													children: km.cue
												}),
												/* @__PURE__ */ jsx("p", {
													className: "mt-1 text-xs leading-relaxed theme-secondary",
													children: km.description
												})
											]
										}, km.time))
									})]
								}),
								splitVerdict && /* @__PURE__ */ jsxs("div", {
									className: "border-2 theme-border-strong theme-card p-5 sm:p-6",
									children: [/* @__PURE__ */ jsx("div", {
										className: "font-mono text-[10px] font-bold tracking-[0.18em] text-[#ef0035]",
										children: "TWO CRITICS // SPLIT TAKE"
									}), /* @__PURE__ */ jsxs("div", {
										className: "mt-4 grid gap-4 sm:grid-cols-2",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "border-t theme-border pt-3",
											children: [/* @__PURE__ */ jsxs("div", {
												className: "font-mono text-[10px] font-bold",
												children: ["01 · ", splitVerdict.proCritic.toUpperCase()]
											}), /* @__PURE__ */ jsx("p", {
												className: "mt-1.5 text-xs leading-relaxed theme-secondary",
												children: splitVerdict.proTake
											})]
										}), /* @__PURE__ */ jsxs("div", {
											className: "border-t theme-border pt-3",
											children: [/* @__PURE__ */ jsxs("div", {
												className: "font-mono text-[10px] font-bold",
												children: ["02 · ", splitVerdict.counterCritic.toUpperCase()]
											}), /* @__PURE__ */ jsx("p", {
												className: "mt-1.5 text-xs leading-relaxed theme-secondary",
												children: splitVerdict.counterTake
											})]
										})]
									})]
								}),
								tracklist.length > 0 && /* @__PURE__ */ jsxs("div", {
									className: "border theme-card p-5 sm:p-6",
									children: [/* @__PURE__ */ jsx("div", {
										className: "font-mono text-[10px] font-bold tracking-[0.2em] theme-muted",
										children: "TRACKLIST"
									}), /* @__PURE__ */ jsx("div", {
										className: "mt-3 divide-y divide-[var(--border-subtle)]",
										children: tracklist.map((tr) => /* @__PURE__ */ jsxs("div", {
											className: "flex items-center justify-between py-2.5 text-xs",
											children: [/* @__PURE__ */ jsxs("div", {
												className: "flex items-center gap-2.5",
												children: [/* @__PURE__ */ jsx("span", {
													className: "font-mono font-bold theme-muted",
													children: tr.no
												}), /* @__PURE__ */ jsxs("span", {
													className: "font-semibold",
													children: [
														tr.title,
														" ",
														tr.highlight ? /* @__PURE__ */ jsx("span", {
															className: "text-[#ef0035]",
															children: "★"
														}) : ""
													]
												})]
											}), /* @__PURE__ */ jsx("span", {
												className: "font-mono text-[11px] theme-muted",
												children: tr.duration
											})]
										}, tr.no))
									})]
								})
							]
						})]
					})
				})
			]
		})
	});
}
// src/pages/reviews/[id].astro
var _id__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Id,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Id = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Id;
	const { id = "" } = Astro.params;
	const workerReview = id ? await fetchWorkerArticleBySlug(id) : null;
	const entry = !workerReview && id ? await getEntry("reviews", id) : null;
	if (!workerReview && !entry) return Astro.redirect("/404", 404);
	const Content = (entry ? await render(entry) : null)?.Content;
	const reviewData = workerReview ? {
		id: workerReview.slug,
		title: workerReview.title,
		artist: workerReview.artist || workerReview.author || "OCTAVE Artist",
		label: workerReview.label || "Independent",
		city: workerReview.city || "Global",
		format: workerReview.format || "ALBUM",
		releaseDate: workerReview.publishDate,
		score: workerReview.score ?? 8.5,
		essential: Boolean(workerReview.essential),
		genre: workerReview.genre || "Music",
		ragaMood: workerReview.subCategory || "Editorial",
		bpm: workerReview.bpm,
		cover: workerReview.heroImage,
		author: workerReview.author,
		readTime: workerReview.readTime,
		excerpt: workerReview.subheading,
		spotifyUrl: workerReview.spotifyUrl,
		atmosphereBg: workerReview.atmosphereBg || "#141414",
		isDemo: workerReview.isDemo,
		bodyHtml: workerReview.bodyHtml || ""
	} : {
		id: entry.id,
		title: entry.data.title,
		artist: entry.data.artist,
		label: entry.data.label,
		city: entry.data.city,
		format: entry.data.format,
		releaseDate: entry.data.releaseDate,
		score: entry.data.score,
		essential: entry.data.essential,
		genre: entry.data.genre,
		ragaMood: entry.data.ragaMood,
		bpm: entry.data.bpm,
		cover: entry.data.cover,
		author: entry.data.author,
		readTime: entry.data.readTime,
		excerpt: entry.data.excerpt,
		spotifyUrl: entry.data.spotifyUrl,
		atmosphereBg: entry.data.accentColor || "#141414",
		isDemo: entry.data.isDemo,
		keyMoments: entry.data.keyMoments,
		splitVerdict: entry.data.splitVerdict,
		tracklist: entry.data.tracklist
	};
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "Review",
		name: `${reviewData.artist} — ${reviewData.title}`,
		reviewBody: reviewData.excerpt,
		datePublished: reviewData.releaseDate,
		author: {
			"@type": "Person",
			name: reviewData.author
		},
		reviewRating: {
			"@type": "Rating",
			ratingValue: reviewData.score,
			bestRating: 10
		}
	};
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, {
		"title": `${reviewData.artist} — ${reviewData.title} | ${SITE_CONFIG.brandName}`,
		"description": reviewData.excerpt,
		"ogImage": reviewData.cover,
		"ogType": "article",
		"jsonLd": jsonLd
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ReviewReader", ReviewReader, {
		"client:load": true,
		"id": reviewData.id,
		"title": reviewData.title,
		"artist": reviewData.artist,
		"label": reviewData.label,
		"city": reviewData.city,
		"format": reviewData.format,
		"releaseDate": reviewData.releaseDate,
		"score": reviewData.score,
		"essential": reviewData.essential,
		"genre": reviewData.genre,
		"ragaMood": reviewData.ragaMood,
		"bpm": reviewData.bpm,
		"cover": reviewData.cover,
		"author": reviewData.author,
		"readTime": reviewData.readTime,
		"excerpt": reviewData.excerpt,
		"spotifyUrl": reviewData.spotifyUrl,
		"atmosphereBg": reviewData.atmosphereBg,
		"isDemo": reviewData.isDemo,
		"keyMoments": reviewData.keyMoments,
		"splitVerdict": reviewData.splitVerdict,
		"tracklist": reviewData.tracklist,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/ReviewReader.tsx",
		"client:component-export": "default"
	}, { "default": ($$result) => renderTemplate`${workerReview ? renderTemplate`${maybeRenderHead($$result)}<div>${unescapeHTML(reviewData.bodyHtml)}</div>` : Content && renderTemplate`${renderComponent($$result, "Content", Content, {})}`}` })}` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/reviews/[id].astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/reviews/[id].astro";
var $$url = "/reviews/[id]";
// \0virtual:astro:page:src/pages/reviews/[id]@_@astro
var page = () => _id__exports;
export { page };

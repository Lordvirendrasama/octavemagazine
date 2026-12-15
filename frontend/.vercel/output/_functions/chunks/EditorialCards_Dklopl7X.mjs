import "react";
import { MotionConfig, motion } from "motion/react";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/EditorialCards.tsx
function CategoryPill({ label, red = false }) {
	return /* @__PURE__ */ jsx("span", {
		className: `inline-block px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.18em] uppercase ${red ? "bg-[#ef0035] text-white" : "border theme-card"}`,
		children: label
	});
}
function PullQuoteBlock({ quote }) {
	return /* @__PURE__ */ jsx(MotionConfig, {
		reducedMotion: "user",
		children: /* @__PURE__ */ jsx(motion.blockquote, {
			initial: {
				opacity: 0,
				x: -14
			},
			whileInView: {
				opacity: 1,
				x: 0
			},
			viewport: {
				once: true,
				amount: .2
			},
			transition: {
				duration: .65,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "my-8 border-l-4 border-[#ef0035] bg-[var(--bg-subtle)] px-5 py-5 sm:px-7",
			children: /* @__PURE__ */ jsxs("p", {
				className: "font-editorial text-2xl italic leading-snug text-[var(--fg-primary)] sm:text-3xl",
				children: [
					"“",
					quote,
					"”"
				]
			})
		})
	});
}
function RelatedStoriesStrip({ items }) {
	if (!items.length) return null;
	return /* @__PURE__ */ jsx("section", {
		className: "border-t theme-border theme-subtle px-4 py-12 sm:px-6 lg:px-8",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-6xl",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-end justify-between border-b theme-border pb-4",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
					className: "font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]",
					children: "CONTINUE READING"
				}), /* @__PURE__ */ jsx("h2", {
					className: "font-display-octave mt-1 text-3xl sm:text-4xl",
					children: "RELATED DISPATCHES"
				})] }), /* @__PURE__ */ jsx("a", {
					href: "/discover",
					className: "font-mono text-xs font-bold hover:text-[#ef0035]",
					children: "DISCOVER ALL →"
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "mt-6 grid grid-cols-1 gap-6 md:grid-cols-3",
				children: items.slice(0, 3).map((item) => /* @__PURE__ */ jsxs("a", {
					href: item.href,
					"data-morph-card": true,
					className: "group flex flex-col justify-between border theme-card p-4 transition hover:border-[var(--border-strong)]",
					children: [/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("div", {
							className: "overflow-hidden bg-black/15",
							children: /* @__PURE__ */ jsx("img", {
								src: item.heroImage,
								alt: item.title,
								className: "aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]",
								loading: "lazy"
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-3 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ jsx(CategoryPill, {
								label: item.category,
								red: item.featured
							}), /* @__PURE__ */ jsx("span", {
								className: "font-mono text-[10px] theme-muted",
								children: item.readTime
							})]
						}),
						/* @__PURE__ */ jsx("h3", {
							className: "font-display-octave mt-2.5 text-xl leading-[0.98] group-hover:text-[#ef0035]",
							children: item.title
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-2 line-clamp-2 text-xs leading-relaxed theme-secondary",
							children: item.subheading
						})
					] }), /* @__PURE__ */ jsx("div", {
						className: "mt-4 border-t theme-border pt-2.5 font-mono text-[10px] font-bold text-[#ef0035]",
						children: "READ STORY →"
					})]
				}, item.slug))
			})]
		})
	});
}
export { RelatedStoriesStrip as n, PullQuoteBlock as t };

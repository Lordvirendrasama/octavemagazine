import "react";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/OctavePrimitives.tsx
function CrosshairCorners({ color = "var(--fg-muted)", insetClass = "inset-3 sm:inset-5" }) {
	const markClass = "pointer-events-none absolute font-mono text-[11px] font-medium leading-none opacity-55 select-none";
	return /* @__PURE__ */ jsxs("div", {
		className: `pointer-events-none absolute ${insetClass} z-20`,
		style: { color },
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ jsx("span", {
				className: `${markClass} top-0 left-0`,
				children: "+"
			}),
			/* @__PURE__ */ jsx("span", {
				className: `${markClass} top-0 right-0`,
				children: "+"
			}),
			/* @__PURE__ */ jsx("span", {
				className: `${markClass} bottom-0 left-0`,
				children: "+"
			}),
			/* @__PURE__ */ jsx("span", {
				className: `${markClass} bottom-0 right-0`,
				children: "+"
			})
		]
	});
}
function CornerReticles({ color = "#EF0035", expanded = false }) {
	const offset = expanded ? "-8px" : "-4px";
	const base = {
		borderColor: color,
		transition: "all 220ms cubic-bezier(0.22, 1, 0.36, 1)"
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "pointer-events-none absolute inset-0 z-20",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "absolute h-3 w-3 border-t-[1.5px] border-l-[1.5px]",
				style: {
					...base,
					top: offset,
					left: offset
				}
			}),
			/* @__PURE__ */ jsx("span", {
				className: "absolute h-3 w-3 border-t-[1.5px] border-r-[1.5px]",
				style: {
					...base,
					top: offset,
					right: offset
				}
			}),
			/* @__PURE__ */ jsx("span", {
				className: "absolute h-3 w-3 border-b-[1.5px] border-l-[1.5px]",
				style: {
					...base,
					bottom: offset,
					left: offset
				}
			}),
			/* @__PURE__ */ jsx("span", {
				className: "absolute h-3 w-3 border-b-[1.5px] border-r-[1.5px]",
				style: {
					...base,
					bottom: offset,
					right: offset
				}
			})
		]
	});
}
function ScoreDial({ score, size = 44, tone = "auto" }) {
	const radius = (size - 6) / 2;
	const circ = 2 * Math.PI * radius;
	const pct = Math.max(0, Math.min(1, score / 10));
	const trackColor = tone === "dark" ? "rgba(9,9,11,0.14)" : tone === "light" ? "rgba(255,255,255,0.22)" : "var(--dial-track)";
	const textColor = tone === "dark" ? "#09090b" : tone === "light" ? "#ffffff" : "var(--fg-primary)";
	return /* @__PURE__ */ jsxs("div", {
		className: "relative inline-flex shrink-0 items-center justify-center",
		style: {
			width: size,
			height: size
		},
		children: [/* @__PURE__ */ jsxs("svg", {
			width: size,
			height: size,
			className: "absolute inset-0 -rotate-90",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ jsx("circle", {
				cx: size / 2,
				cy: size / 2,
				r: radius,
				fill: "none",
				stroke: trackColor,
				strokeWidth: "2"
			}), /* @__PURE__ */ jsx("circle", {
				cx: size / 2,
				cy: size / 2,
				r: radius,
				fill: "none",
				stroke: "#EF0035",
				strokeWidth: "2.5",
				strokeDasharray: circ,
				strokeDashoffset: circ * (1 - pct),
				strokeLinecap: "round"
			})]
		}), /* @__PURE__ */ jsx("span", {
			className: "relative z-10 font-mono text-[11px] font-bold tracking-tighter",
			style: { color: textColor },
			children: score.toFixed(1)
		})]
	});
}
function GPSBadge({ label = "WORLD ROOM // ACTIVE", lat = `35°39'54"N`, lng = `139°42'47"E`, thumb = "/images/cover-listening.jpg", city = "AOYAMA HORN PAVILION, TOKYO" }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "inline-flex w-full max-w-md items-center justify-between gap-4 border theme-card p-3.5 sm:w-auto",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-1.5 font-mono text-[9px] font-bold tracking-[0.18em] text-[#ef0035]",
					children: [/* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-[#ef0035]" }), /* @__PURE__ */ jsx("span", { children: label })]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "font-display-octave mt-1 text-xl leading-none sm:text-2xl",
					children: [
						lat,
						" · ",
						lng
					]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-1 truncate font-mono text-[10px] tracking-wider theme-muted",
					children: city
				})
			]
		}), /* @__PURE__ */ jsx("div", {
			className: "h-14 w-14 shrink-0 overflow-hidden border theme-border",
			children: /* @__PURE__ */ jsx("img", {
				src: thumb,
				alt: city,
				className: "h-full w-full object-cover",
				loading: "lazy"
			})
		})]
	});
}
export { ScoreDial as i, CrosshairCorners as n, GPSBadge as r, CornerReticles as t };

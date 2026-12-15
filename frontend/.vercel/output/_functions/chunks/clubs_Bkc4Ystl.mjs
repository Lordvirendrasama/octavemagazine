import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { b as renderTemplate, f as renderComponent, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import "./compiler_BqvHDFLe.mjs";
import { t as getCollection } from "./_astro_content_BLVGHTPw.mjs";
import { a as fetchWorkerClubs, t as $$OctaveLayout } from "./OctaveLayout_D-YzYDpY.mjs";
import { useEffect, useState } from "react";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
import { r as toggleCrateItem } from "./crateStore_I9LIuV66.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
import { r as GPSBadge } from "./OctavePrimitives_pIoF_lvy.mjs";
// src/components/EventRsvpCard.tsx
function EventRsvpCard({ event }) {
	const [going, setGoing] = useState(false);
	useEffect(() => {
		try {
			const saved = JSON.parse(localStorage.getItem("octave-rsvps") || "{}");
			setGoing(Boolean(saved[event.id]));
		} catch {}
	}, [event.id]);
	const toggleRsvp = async () => {
		const next = !going;
		setGoing(next);
		try {
			const saved = JSON.parse(localStorage.getItem("octave-rsvps") || "{}");
			saved[event.id] = next;
			localStorage.setItem("octave-rsvps", JSON.stringify(saved));
			if (next) fetch(`${SITE_CONFIG.backendUrl}/api/public/clubs/events/${encodeURIComponent(event.id)}/rsvp`, {
				method: "POST",
				cache: "no-store"
			}).catch(() => {});
		} catch {}
		if (next) toggleCrateItem({
			id: `event-${event.id}`,
			type: "event",
			title: event.title,
			subtitle: `${event.dateLabel} · ${event.city}`,
			cover: event.poster,
			href: "/clubs"
		});
	};
	return /* @__PURE__ */ jsxs("article", {
		className: "flex flex-col justify-between border theme-card p-5 transition hover:border-[var(--border-strong)]",
		children: [/* @__PURE__ */ jsxs("div", { children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between font-mono text-[10px] font-bold tracking-[0.16em] text-[#ef0035]",
				children: [/* @__PURE__ */ jsxs("span", { children: [
					event.index,
					" — ",
					event.dateLabel
				] }), /* @__PURE__ */ jsx("span", { children: event.city })]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "mt-3 overflow-hidden border theme-border bg-black/10",
				children: /* @__PURE__ */ jsx("img", {
					src: event.poster,
					alt: event.title,
					className: "aspect-[16/10] w-full object-cover",
					loading: "lazy"
				})
			}),
			/* @__PURE__ */ jsx("h3", {
				className: "font-display-octave mt-4 text-2xl leading-[0.95]",
				children: event.title
			}),
			/* @__PURE__ */ jsx("div", {
				className: "mt-1 font-mono text-[11px] font-semibold theme-muted",
				children: event.venue
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-2 text-xs leading-relaxed theme-secondary",
				children: event.summary
			})
		] }), /* @__PURE__ */ jsxs("div", {
			className: "mt-5 flex items-center justify-between gap-2 border-t theme-border pt-3",
			children: [/* @__PURE__ */ jsx("span", {
				className: "truncate font-mono text-[10px] theme-muted",
				children: event.lat
			}), /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: toggleRsvp,
				className: `min-h-[38px] shrink-0 cursor-pointer px-4 py-1.5 font-mono text-[10px] font-bold tracking-wider transition ${going ? "bg-[#ef0035] text-white" : "border theme-border-strong theme-btn-outline"}`,
				children: going ? `CONFIRMED ✓ (${event.rsvpCount + 1})` : `RSVP (${event.rsvpCount})`
			})]
		})]
	});
}
// src/components/GlobalRadarMap.tsx
var WORLD_HUBS = [
	{
		city: "London",
		country: "UK",
		coords: `51°28'N · 0°04'W`,
		room: "Peckham Sound Hall",
		x: 38,
		y: 27,
		active: true
	},
	{
		city: "Berlin",
		country: "DE",
		coords: `52°30'N · 13°25'E`,
		room: "Kreuzberg Studio 04",
		x: 56,
		y: 24,
		active: true
	},
	{
		city: "New York",
		country: "US",
		coords: `40°42'N · 74°00'W`,
		room: "Bushwick Tape Exchange",
		x: 20,
		y: 37
	},
	{
		city: "Lagos",
		country: "NG",
		coords: `6°31'N · 3°22'E`,
		room: "Surulere Voltage Room",
		x: 48,
		y: 58
	},
	{
		city: "São Paulo",
		country: "BR",
		coords: `23°33'S · 46°38'W`,
		room: "Paulista Loft 12",
		x: 31,
		y: 74
	},
	{
		city: "Mumbai",
		country: "IN",
		coords: `19°04'N · 72°52'E`,
		room: "Lower Parel Analog Lab",
		x: 69,
		y: 49
	},
	{
		city: "Tokyo",
		country: "JP",
		coords: `35°39'N · 139°42'E`,
		room: "Aoyama Horn Pavilion",
		x: 86,
		y: 38,
		active: true
	}
];
function GlobalRadarMap() {
	const [selected, setSelected] = useState(WORLD_HUBS[6]);
	return /* @__PURE__ */ jsxs("div", {
		className: "rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-paper)] p-5 sm:p-6",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-col justify-between gap-3 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-center",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
					className: "font-mono text-[10px] font-bold tracking-[0.18em] text-[#ef0035]",
					children: "WORLD LISTENING NETWORK · INTERACTIVE MAP"
				}), /* @__PURE__ */ jsxs("div", {
					className: "font-editorial mt-1 text-2xl sm:text-3xl",
					children: [
						selected.city,
						", ",
						selected.country,
						" — ",
						selected.room
					]
				})] }), /* @__PURE__ */ jsx("div", {
					className: "rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3.5 py-1.5 font-mono text-[11px] font-semibold",
					children: selected.coords
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "relative mt-4 aspect-[21/9] min-h-[180px] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)]",
				children: [/* @__PURE__ */ jsxs("svg", {
					viewBox: "0 0 100 45",
					className: "h-full w-full",
					"aria-hidden": "true",
					children: [
						[15, 30].map((y) => /* @__PURE__ */ jsx("line", {
							x1: "0",
							y1: y,
							x2: "100",
							y2: y,
							stroke: "var(--border-subtle)",
							strokeWidth: "0.2",
							strokeDasharray: "1 1"
						}, y)),
						[
							20,
							40,
							60,
							80
						].map((x) => /* @__PURE__ */ jsx("line", {
							x1: x,
							y1: "0",
							x2: x,
							y2: "45",
							stroke: "var(--border-subtle)",
							strokeWidth: "0.2",
							strokeDasharray: "1 1"
						}, x)),
						/* @__PURE__ */ jsx("path", {
							d: "M 26 16 Q 48 6 87 17",
							fill: "none",
							stroke: "#EF0035",
							strokeOpacity: "0.32",
							strokeWidth: "0.35",
							strokeDasharray: "1 1"
						}),
						/* @__PURE__ */ jsx("path", {
							d: "M 34 33 Q 50 18 69 21",
							fill: "none",
							stroke: "#EF0035",
							strokeOpacity: "0.28",
							strokeWidth: "0.35",
							strokeDasharray: "1 1"
						})
					]
				}), WORLD_HUBS.map((hub) => {
					const isSelected = selected.city === hub.city;
					return /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setSelected(hub),
						"aria-label": `Select listening room in ${hub.city}`,
						style: {
							left: `${hub.x}%`,
							top: `${hub.y}%`
						},
						className: "group absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer p-1.5 focus:outline-none",
						children: /* @__PURE__ */ jsxs("span", {
							className: "pointer-events-none relative flex items-center gap-1.5",
							children: [
								hub.active && /* @__PURE__ */ jsx("span", { className: "pointer-events-none absolute -inset-1.5 animate-ping rounded-full bg-[#ef0035]/35" }),
								/* @__PURE__ */ jsx("span", { className: `pointer-events-none relative h-3 w-3 rounded-full border transition ${isSelected ? "scale-125 border-black bg-[#ef0035]" : hub.active ? "border-white bg-[#ef0035]" : "border-black bg-white group-hover:bg-[#ef0035]"}` }),
								/* @__PURE__ */ jsx("span", {
									className: `pointer-events-none hidden rounded border px-1.5 py-0.5 font-mono text-[9px] font-bold sm:inline-block ${isSelected ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--surface-paper)]" : "border-[var(--border-subtle)] bg-[var(--surface-paper)]/95 text-[var(--ink-primary)]"}`,
									children: hub.city.toUpperCase()
								})
							]
						})
					}, hub.city);
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "mt-3 flex flex-wrap gap-1.5",
				children: WORLD_HUBS.map((hub) => /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => setSelected(hub),
					className: `cursor-pointer border px-3 py-1 font-mono text-[10px] font-semibold transition ${selected.city === hub.city ? "border-[#ef0035] bg-[#ef0035] text-white" : "theme-card hover:border-[var(--border-strong)]"}`,
					children: hub.city
				}, hub.city))
			})
		]
	});
}
// src/pages/clubs.astro
var clubs_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Clubs,
	file: () => $$file,
	url: () => $$url
});
var $$Clubs = createComponent(async ($$result, $$props, $$slots) => {
	const { events: workerEvents } = await fetchWorkerClubs();
	const rawEvents = workerEvents.length === 0 ? await getCollection("events") : [];
	const events = workerEvents.length > 0 ? workerEvents.map((e, i) => ({
		id: String(e.id || e.slug || `event-${i}`),
		index: String(e.index || String(i + 1).padStart(2, "0")),
		title: String(e.title || "Listening Session"),
		venue: String(e.venue || e.room || "OCTAVE Room"),
		city: String(e.city || "Global"),
		date: String(e.date || e.event_date || "TBA"),
		time: String(e.time || "20:00"),
		lat: Number(e.lat || 51.5074),
		lng: Number(e.lng || -.1278),
		rsvpCount: Number(e.rsvp_count ?? e.rsvpCount ?? 0),
		description: String(e.description || ""),
		image: String(e.image || e.cover_image || "/images/issue-cover.jpg"),
		status: String(e.status || "OPEN")
	})) : [...rawEvents].sort((a, b) => a.data.index.localeCompare(b.data.index)).map((e) => ({
		id: e.id,
		...e.data
	}));
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, { "title": `Listening Rooms & Clubs — ${SITE_CONFIG.brandName}` }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="theme-page border-b theme-border px-4 py-12 sm:px-6 sm:py-16 lg:px-8"><div class="mx-auto max-w-7xl"><div class="font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">SOUND ROOMS // LIVE GATHERINGS</div><h1 class="font-display-octave mt-2 text-5xl sm:text-7xl">GLOBAL LISTENING ROOMS</h1><p class="mt-2 max-w-xl font-editorial text-lg theme-secondary">Hi-fi playback salons, tape clinics, and live sessions across international cities.</p><div class="mt-6">${renderComponent($$result, "GPSBadge", GPSBadge, {
		"client:load": true,
		"label": "CHAPTER 01 // FEATURED ROOM",
		"lat": events[0]?.lat,
		"lng": events[0]?.lng,
		"city": `${events[0]?.venue}, ${events[0]?.city}`,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/OctavePrimitives.tsx",
		"client:component-export": "GPSBadge"
	})}</div></div></section><section class="theme-subtle px-4 py-12 sm:px-6 lg:px-8"><div class="mx-auto max-w-7xl space-y-10">${renderComponent($$result, "GlobalRadarMap", GlobalRadarMap, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/GlobalRadarMap.tsx",
		"client:component-export": "default"
	})}<div><div class="mb-6 border-b theme-border pb-4"><div class="font-mono text-[10px] font-bold tracking-[0.18em] text-[#ef0035]">UPCOMING SCHEDULE // RSVP</div><h2 class="font-display-octave mt-1 text-3xl sm:text-5xl">SOUND ROOM GATHERINGS</h2></div><div class="grid grid-cols-1 gap-6 md:grid-cols-3">${events.map((ev) => renderTemplate`${renderComponent($$result, "EventRsvpCard", EventRsvpCard, {
		"client:load": true,
		"event": ev,
		"client:component-hydration": "load",
		"client:component-path": "E:/Coded Apps/Raga Magazine Website/frontend/src/components/EventRsvpCard.tsx",
		"client:component-export": "default"
	})}`)}</div></div></div></section>` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/clubs.astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/clubs.astro";
var $$url = "/clubs";
// \0virtual:astro:page:src/pages/clubs@_@astro
var page = () => clubs_exports;
export { page };

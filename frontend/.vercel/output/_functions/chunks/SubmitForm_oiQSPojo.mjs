import { useEffect, useState } from "react";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/SubmitForm.tsx
function SubmitForm({ heading = "EDITORIAL DESK & ENQUIRIES" }) {
	const [artist, setArtist] = useState("");
	const [title, setTitle] = useState("");
	const [format, setFormat] = useState("EDITORIAL SUBMISSION");
	const [city, setCity] = useState("");
	const [link, setLink] = useState("");
	const [raga, setRaga] = useState("");
	const [notes, setNotes] = useState("");
	const [pitches, setPitches] = useState([]);
	const [sent, setSent] = useState(false);
	useEffect(() => {
		try {
			setPitches(JSON.parse(localStorage.getItem("octave-pitches") || "[]"));
		} catch {}
	}, []);
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!artist.trim() || !title.trim()) return;
		const next = [{
			id: String(Date.now()),
			artist,
			title,
			format,
			city: city || "Global / Remote",
			link: link || `https://${SITE_CONFIG.domain}`,
			raga: raga || "Music / Culture",
			notes,
			submittedAt: (/* @__PURE__ */ new Date()).toLocaleDateString()
		}, ...pitches];
		setPitches(next);
		localStorage.setItem("octave-pitches", JSON.stringify(next));
		try {
			await fetch(`${SITE_CONFIG.backendUrl}/api/public/contact`, {
				method: "POST",
				cache: "no-store",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					name: artist,
					subject: title,
					department: format,
					city_country: city || "Global / Remote",
					category_genre: raga || "Music / Culture",
					media_url: link || `https://${SITE_CONFIG.domain}`,
					message: notes
				})
			});
		} catch {}
		setArtist("");
		setTitle("");
		setCity("");
		setLink("");
		setRaga("");
		setNotes("");
		setSent(true);
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "grid gap-8 lg:grid-cols-12",
		children: [/* @__PURE__ */ jsxs("form", {
			onSubmit: handleSubmit,
			className: "space-y-4 border theme-card p-5 sm:p-8 lg:col-span-7",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]",
					children: [
						heading,
						" // ",
						SITE_CONFIG.domain.toUpperCase()
					]
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "font-display-octave text-3xl sm:text-4xl",
					children: "SEND PITCHES, PRESS RELEASES OR INQUIRIES"
				}),
				sent && /* @__PURE__ */ jsxs("div", {
					className: "border border-[#ef0035] bg-[#ef0035]/10 px-4 py-3 font-mono text-xs font-bold text-[#ef0035]",
					children: [
						"✓ RECEIVED — LOGGED TO EDITORIAL INBOX AT ",
						SITE_CONFIG.email.toUpperCase(),
						"."
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						className: "font-mono text-[10px] font-bold uppercase theme-muted",
						children: "Name / Artist / Collective *"
					}), /* @__PURE__ */ jsx("input", {
						required: true,
						value: artist,
						onChange: (e) => setArtist(e.target.value),
						placeholder: "e.g. Artist, Publicist, or Contributor Name",
						className: "theme-input mt-1 min-h-[44px] w-full border px-3.5 py-2.5 text-sm focus:border-[#ef0035] focus:outline-none"
					})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						className: "font-mono text-[10px] font-bold uppercase theme-muted",
						children: "Subject / Release Title *"
					}), /* @__PURE__ */ jsx("input", {
						required: true,
						value: title,
						onChange: (e) => setTitle(e.target.value),
						placeholder: "e.g. Album premiere, interview, or partnership",
						className: "theme-input mt-1 min-h-[44px] w-full border px-3.5 py-2.5 text-sm focus:border-[#ef0035] focus:outline-none"
					})] })]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-4 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							className: "font-mono text-[10px] font-bold uppercase theme-muted",
							children: "Department"
						}), /* @__PURE__ */ jsxs("select", {
							value: format,
							onChange: (e) => setFormat(e.target.value),
							className: "theme-input mt-1 min-h-[44px] w-full border px-3 py-2.5 text-xs font-bold focus:border-[#ef0035] focus:outline-none",
							children: [
								/* @__PURE__ */ jsx("option", { children: "EDITORIAL SUBMISSION" }),
								/* @__PURE__ */ jsx("option", { children: "ARTIST & PR ENQUIRY" }),
								/* @__PURE__ */ jsx("option", { children: "GENERAL ENQUIRY" }),
								/* @__PURE__ */ jsx("option", { children: "COLLABORATION ENQUIRY" }),
								/* @__PURE__ */ jsx("option", { children: "ALBUM REVIEW PITCH" })
							]
						})] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							className: "font-mono text-[10px] font-bold uppercase theme-muted",
							children: "City / Country"
						}), /* @__PURE__ */ jsx("input", {
							value: city,
							onChange: (e) => setCity(e.target.value),
							placeholder: "Tokyo / London / Lagos",
							className: "theme-input mt-1 min-h-[44px] w-full border px-3.5 py-2.5 text-sm focus:border-[#ef0035] focus:outline-none"
						})] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							className: "font-mono text-[10px] font-bold uppercase theme-muted",
							children: "Category / Genre"
						}), /* @__PURE__ */ jsx("input", {
							value: raga,
							onChange: (e) => setRaga(e.target.value),
							placeholder: "Electronic / Culture / Jazz",
							className: "theme-input mt-1 min-h-[44px] w-full border px-3.5 py-2.5 text-sm focus:border-[#ef0035] focus:outline-none"
						})] })
					]
				}),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
					className: "font-mono text-[10px] font-bold uppercase theme-muted",
					children: "Audio / Press Kit / Social URL"
				}), /* @__PURE__ */ jsx("input", {
					value: link,
					onChange: (e) => setLink(e.target.value),
					placeholder: "https://open.spotify.com/... or Bandcamp",
					className: "theme-input mt-1 min-h-[44px] w-full border px-3.5 py-2.5 text-sm focus:border-[#ef0035] focus:outline-none"
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
					className: "font-mono text-[10px] font-bold uppercase theme-muted",
					children: "Message / Release Notes"
				}), /* @__PURE__ */ jsx("textarea", {
					rows: 4,
					value: notes,
					onChange: (e) => setNotes(e.target.value),
					placeholder: "Share release dates, listening links, location, or collaboration details...",
					className: "theme-input mt-1 w-full border px-3.5 py-2.5 text-sm focus:border-[#ef0035] focus:outline-none"
				})] }),
				/* @__PURE__ */ jsx("button", {
					type: "submit",
					className: "min-h-[46px] w-full cursor-pointer bg-[#ef0035] px-7 py-3 font-mono text-xs font-bold tracking-widest text-white transition hover:opacity-90 sm:w-auto",
					children: "SEND TO OCTAVE →"
				})
			]
		}), /* @__PURE__ */ jsxs("aside", {
			className: "space-y-5 lg:col-span-5",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "border theme-border theme-card-elevated p-6",
				children: [/* @__PURE__ */ jsx("div", {
					className: "font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]",
					children: "DIRECT DESKS"
				}), /* @__PURE__ */ jsxs("div", {
					className: "mt-4 space-y-3 font-mono text-xs",
					children: [
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
							className: "theme-muted",
							children: "GENERAL & EDITORIAL"
						}), /* @__PURE__ */ jsx("div", {
							className: "font-bold",
							children: SITE_CONFIG.email
						})] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
							className: "theme-muted",
							children: "MUSIC & DEMO SUBMISSIONS"
						}), /* @__PURE__ */ jsx("div", {
							className: "font-bold",
							children: SITE_CONFIG.pitchesEmail
						})] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
							className: "theme-muted",
							children: "PRESS & COLLABORATIONS"
						}), /* @__PURE__ */ jsx("div", {
							className: "font-bold",
							children: SITE_CONFIG.prEmail
						})] })
					]
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "border theme-card p-6",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "font-mono text-[10px] font-bold tracking-widest theme-muted",
					children: [
						"SESSION LOG (",
						pitches.length,
						")"
					]
				}), pitches.length === 0 ? /* @__PURE__ */ jsx("p", {
					className: "mt-2 font-mono text-xs theme-muted",
					children: "No inquiries submitted in this browser session yet."
				}) : /* @__PURE__ */ jsx("div", {
					className: "mt-3 space-y-2.5",
					children: pitches.map((p) => /* @__PURE__ */ jsxs("div", {
						className: "border theme-border bg-[var(--bg-subtle)] p-3",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between font-mono text-[9px] font-bold text-[#ef0035]",
								children: [/* @__PURE__ */ jsx("span", { children: p.format }), /* @__PURE__ */ jsx("span", { children: p.submittedAt })]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-0.5 text-sm font-bold",
								children: [
									p.artist,
									" — ",
									p.title
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "font-mono text-[10px] theme-muted",
								children: [
									p.city,
									" · ",
									p.raga
								]
							})
						]
					}, p.id))
				})]
			})]
		})]
	});
}
export { SubmitForm as t };

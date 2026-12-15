import { useEffect, useState } from "react";
import { n as isInCrate, r as toggleCrateItem } from "./crateStore_I9LIuV66.mjs";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/Top10Widget.tsx
function DeltaBadge({ rank, prevRank }) {
	if (prevRank === null) return /* @__PURE__ */ jsx("span", {
		className: "bg-[#ef0035] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white",
		children: "NEW"
	});
	const diff = prevRank - rank;
	if (diff > 0) return /* @__PURE__ */ jsxs("span", {
		className: "border border-[#ef0035]/40 bg-[#ef0035]/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#ef0035]",
		children: ["▲ +", diff]
	});
	if (diff < 0) return /* @__PURE__ */ jsxs("span", {
		className: "border theme-border px-1.5 py-0.5 font-mono text-[9px] font-medium theme-muted",
		children: ["▼ ", diff]
	});
	return /* @__PURE__ */ jsx("span", {
		className: "border theme-border px-1.5 py-0.5 font-mono text-[9px] font-medium theme-muted",
		children: "—"
	});
}
function Top10Widget({ issues, compact = false }) {
	const sorted = [...issues].sort((a, b) => b.issueNumber - a.issueNumber);
	const [issueIdx, setIssueIdx] = useState(0);
	const [mode, setMode] = useState("editorial");
	const [votes, setVotes] = useState({});
	const [votedIds, setVotedIds] = useState({});
	const [crated, setCrated] = useState({});
	const [posterTitle, setPosterTitle] = useState("OCTAVE TOP 10");
	const issue = sorted[issueIdx] || sorted[0];
	useEffect(() => {
		try {
			setVotes(JSON.parse(localStorage.getItem("raga-top10-votes") || "{}"));
			setVotedIds(JSON.parse(localStorage.getItem("raga-top10-voted") || "{}"));
		} catch {}
		const syncCrate = () => {
			const next = {};
			issue?.tracks.forEach((t) => {
				const key = `track-${t.title}`;
				next[key] = isInCrate(key);
			});
			setCrated(next);
		};
		syncCrate();
		window.addEventListener("raga-crate-updated", syncCrate);
		return () => window.removeEventListener("raga-crate-updated", syncCrate);
	}, [issueIdx]);
	if (!issue) return null;
	const tracksToShow = mode === "community" ? [...issue.tracks].sort((a, b) => b.readerVotes + (votes[b.title] || 0) - (a.readerVotes + (votes[a.title] || 0))) : issue.tracks;
	const displayedTracks = compact ? tracksToShow.slice(0, 5) : tracksToShow;
	const handleVote = (title, trackId) => {
		if (votedIds[title]) return;
		const nextVotes = {
			...votes,
			[title]: (votes[title] || 0) + 1
		};
		const nextVoted = {
			...votedIds,
			[title]: true
		};
		setVotes(nextVotes);
		setVotedIds(nextVoted);
		localStorage.setItem("raga-top10-votes", JSON.stringify(nextVotes));
		localStorage.setItem("raga-top10-voted", JSON.stringify(nextVoted));
		const voteTarget = trackId || title;
		fetch(`${SITE_CONFIG.backendUrl}/api/public/top-10/${encodeURIComponent(voteTarget)}/vote`, {
			method: "POST",
			cache: "no-store",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ title })
		}).catch(() => {});
	};
	const downloadPoster = () => {
		const canvas = document.createElement("canvas");
		canvas.width = 1080;
		canvas.height = 1920;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.fillStyle = "#000000";
		ctx.fillRect(0, 0, 1080, 1920);
		ctx.fillStyle = "#EF0035";
		ctx.fillRect(64, 68, 952, 10);
		ctx.fillStyle = "#ffffff";
		ctx.font = "800 84px sans-serif";
		ctx.fillText(posterTitle.toUpperCase().slice(0, 18), 64, 175);
		ctx.fillStyle = "#a1a1aa";
		ctx.font = "600 24px monospace";
		ctx.fillText(`${SITE_CONFIG.brandName}  //  ${issue.issueLabel}`, 68, 226);
		ctx.fillStyle = "rgba(255,255,255,0.2)";
		ctx.fillRect(64, 260, 952, 1.5);
		tracksToShow.slice(0, 10).forEach((t, i) => {
			const y = 365 + i * 134;
			ctx.fillStyle = "#EF0035";
			ctx.font = "800 48px sans-serif";
			ctx.fillText(String(i + 1).padStart(2, "0"), 68, y);
			ctx.fillStyle = "#ffffff";
			ctx.font = "700 32px sans-serif";
			ctx.fillText(t.title.slice(0, 30), 165, y - 10);
			ctx.fillStyle = "#a1a1aa";
			ctx.font = "500 21px monospace";
			ctx.fillText(`${t.artist.toUpperCase()} · ${t.raga.toUpperCase()} · ${t.bpm} BPM`, 165, y + 24);
			ctx.fillStyle = "rgba(255,255,255,0.12)";
			ctx.fillRect(64, y + 54, 952, 1);
		});
		ctx.fillStyle = "#EF0035";
		ctx.fillRect(64, 1735, 952, 4);
		ctx.fillStyle = "#ffffff";
		ctx.font = "800 62px sans-serif";
		ctx.fillText("OCTAVE MAGAZINE", 64, 1835);
		ctx.fillStyle = "#EF0035";
		ctx.font = "700 22px monospace";
		ctx.fillText("MUSIC. CULTURE. PEOPLE.", 64, 1875);
		const a = document.createElement("a");
		a.href = canvas.toDataURL("image/png");
		a.download = `octave-top10-issue-${issue.issueNumber}.png`;
		a.click();
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "w-full text-[var(--fg-primary)]",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-col gap-3 border-b theme-border pb-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ jsx("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [
						"editorial",
						"community",
						...compact ? [] : ["canon"]
					].map((tab) => /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setMode(tab),
						className: `min-h-[38px] cursor-pointer px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider transition ${mode === tab ? "bg-[#ef0035] text-white" : "border theme-card hover:border-[var(--border-strong)]"}`,
						children: tab === "editorial" ? "DESK PICKS" : tab === "community" ? "READERS' VOTE" : "WORLD CANON"
					}, tab))
				}), sorted.length > 1 && /* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-1 self-start border theme-card-elevated px-3 py-1 font-mono text-[10px] font-bold sm:self-auto",
					children: [/* @__PURE__ */ jsx("span", {
						className: "theme-muted",
						children: "ISSUE:"
					}), sorted.map((iss, idx) => /* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: () => setIssueIdx(idx),
						className: `cursor-pointer px-2.5 py-0.5 transition ${idx === issueIdx ? "theme-btn-contrast" : "hover:underline"}`,
						children: ["0", iss.issueNumber]
					}, iss.issueNumber))]
				})]
			}),
			mode === "canon" ? /* @__PURE__ */ jsx("div", {
				className: "mt-6 space-y-5",
				children: (issue.canonLists.length > 0 ? issue.canonLists : sorted[0].canonLists).map((canon) => /* @__PURE__ */ jsxs("div", {
					className: "border theme-card-elevated p-5 sm:p-6",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "font-mono text-[10px] font-bold tracking-[0.18em] text-[#ef0035]",
							children: canon.subtitle
						}),
						/* @__PURE__ */ jsx("h3", {
							className: "font-display-octave mt-1 text-2xl sm:text-3xl",
							children: canon.title
						}),
						/* @__PURE__ */ jsx("div", {
							className: "mt-4 divide-y divide-[var(--border-subtle)]",
							children: canon.items.map((item) => /* @__PURE__ */ jsxs("div", {
								className: "flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-baseline gap-3",
									children: [/* @__PURE__ */ jsx("span", {
										className: "font-display-octave text-2xl text-[#ef0035]",
										children: String(item.rank).padStart(2, "0")
									}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
										className: "font-bold",
										children: item.title
									}), /* @__PURE__ */ jsxs("span", {
										className: "ml-2 font-mono text-xs theme-muted",
										children: [
											"— ",
											item.artist,
											" (",
											item.year,
											")"
										]
									})] })]
								}), /* @__PURE__ */ jsx("p", {
									className: "font-mono text-[11px] theme-muted sm:max-w-sm sm:text-right",
									children: item.note
								})]
							}, item.rank))
						})
					]
				}, canon.id))
			}) : /* @__PURE__ */ jsx("div", {
				className: "mt-2 divide-y divide-[var(--border-subtle)]",
				children: displayedTracks.map((t, index) => {
					const crateKey = `track-${t.title}`;
					const displayRank = mode === "community" ? index + 1 : t.rank;
					const totalVotes = t.readerVotes + (votes[t.title] || 0);
					return /* @__PURE__ */ jsxs("div", {
						className: "group flex flex-col justify-between gap-3 py-4 transition hover:bg-[var(--bg-subtle)] sm:flex-row sm:items-center sm:px-2",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3.5 sm:gap-4",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "w-11 shrink-0 text-center",
									children: [/* @__PURE__ */ jsx("div", {
										className: "font-display-octave text-3xl leading-none text-[var(--fg-primary)] group-hover:text-[#ef0035]",
										children: String(displayRank).padStart(2, "0")
									}), /* @__PURE__ */ jsx("div", {
										className: "mt-1",
										children: /* @__PURE__ */ jsx(DeltaBadge, {
											rank: t.rank,
											prevRank: t.prevRank
										})
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "relative h-14 w-14 shrink-0 overflow-hidden rounded-full border theme-border bg-black p-0.5 sm:h-15 sm:w-15",
									children: [/* @__PURE__ */ jsx("img", {
										src: t.cover,
										alt: t.title,
										className: "vinyl-spin h-full w-full rounded-full object-cover"
									}), /* @__PURE__ */ jsx("span", { className: "pointer-events-none absolute top-1/2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-black bg-white" })]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [/* @__PURE__ */ jsx("h3", {
												className: "text-sm font-bold tracking-tight sm:text-base",
												children: t.title
											}), /* @__PURE__ */ jsxs("span", {
												className: "border theme-border bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[9px] font-semibold theme-muted",
												children: [
													t.raga,
													" · ",
													t.bpm,
													" BPM"
												]
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "font-mono text-xs theme-muted",
											children: [
												t.artist,
												" — ",
												/* @__PURE__ */ jsx("span", {
													className: "italic",
													children: t.album
												})
											]
										}),
										!compact && /* @__PURE__ */ jsx("p", {
											className: "mt-1 max-w-xl text-xs theme-secondary",
											children: t.blurb
										})
									]
								})
							]
						}), /* @__PURE__ */ jsxs("div", {
							className: "flex shrink-0 items-center justify-end gap-2 pl-14 sm:pl-0",
							children: [/* @__PURE__ */ jsxs("button", {
								type: "button",
								onClick: () => handleVote(t.title),
								className: `min-h-[36px] shrink-0 whitespace-nowrap cursor-pointer rounded-full px-3.5 py-1 font-mono text-[10px] font-bold transition ${votedIds[t.title] ? "bg-[#ef0035] text-white" : "border theme-card hover:border-[#ef0035] hover:text-[#ef0035]"}`,
								children: ["▲ ", totalVotes]
							}), /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => toggleCrateItem({
									id: crateKey,
									type: "track",
									title: t.title,
									subtitle: `${t.artist} · ${t.raga}`,
									cover: t.cover,
									href: "/top-10",
									spotifyUrl: t.spotifyUrl
								}),
								className: `min-h-[36px] shrink-0 whitespace-nowrap cursor-pointer rounded-full px-3.5 py-1 font-mono text-[10px] font-bold transition ${crated[crateKey] ? "theme-btn-contrast" : "border theme-card hover:border-[var(--border-strong)]"}`,
								children: crated[crateKey] ? "SAVED ✓" : "+ CRATE"
							})]
						})]
					}, t.title);
				})
			}),
			!compact && mode !== "canon" && /* @__PURE__ */ jsx("div", {
				className: "mt-8 border border-black bg-black p-5 text-white sm:p-6",
				children: /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col justify-between gap-4 sm:flex-row sm:items-center",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
						className: "font-mono text-[10px] font-bold tracking-[0.18em] text-[#ef0035]",
						children: "PRINT STUDIO // 1080×1920 OCTAVE EDITION"
					}), /* @__PURE__ */ jsx("h3", {
						className: "font-display-octave mt-1 text-2xl sm:text-3xl",
						children: "EXPORT GRAPHIC TOP 10 POSTER"
					})] }), /* @__PURE__ */ jsxs("div", {
						className: "flex flex-col gap-2 sm:flex-row sm:items-center",
						children: [/* @__PURE__ */ jsx("input", {
							type: "text",
							value: posterTitle,
							onChange: (e) => setPosterTitle(e.target.value),
							"aria-label": "Poster heading",
							className: "min-h-[42px] border border-white/25 bg-white/10 px-3.5 py-2 font-mono text-xs font-bold text-white"
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: downloadPoster,
							className: "min-h-[42px] cursor-pointer bg-[#ef0035] px-5 py-2 font-mono text-xs font-bold text-white transition hover:bg-white hover:text-black",
							children: "DOWNLOAD PNG ↓"
						})]
					})]
				})
			})
		]
	});
}
export { Top10Widget as t };

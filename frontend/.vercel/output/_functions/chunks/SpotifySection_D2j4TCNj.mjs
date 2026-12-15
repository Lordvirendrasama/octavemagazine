import { useEffect, useState } from "react";
import { n as getSpotifyEmbedUrl, t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/SpotifySection.tsx
function SpotifySection({ compact = false }) {
	const [urlInput, setUrlInput] = useState(SITE_CONFIG.spotifyPlaylistUrl);
	const [savedUrl, setSavedUrl] = useState(SITE_CONFIG.spotifyPlaylistUrl);
	const [error, setError] = useState("");
	useEffect(() => {
		fetch(`${SITE_CONFIG.backendUrl}/api/public/settings`, { cache: "no-store" }).then((r) => r.ok ? r.json() : null).then((d) => {
			const remote = d?.liveSpotifyPlaylistUrl || d?.settings?.spotifyPlaylistUrl;
			if (remote) {
				setSavedUrl(remote);
				setUrlInput(remote);
				return;
			}
			const local = localStorage.getItem("octave-spotify-playlist");
			if (local && !SITE_CONFIG.spotifyPlaylistUrl) {
				setSavedUrl(local);
				setUrlInput(local);
			}
		}).catch(() => {
			try {
				const local = localStorage.getItem("octave-spotify-playlist");
				if (local && !SITE_CONFIG.spotifyPlaylistUrl) {
					setSavedUrl(local);
					setUrlInput(local);
				}
			} catch {}
		});
	}, []);
	const embedUrl = getSpotifyEmbedUrl(savedUrl);
	const handleConnect = async (e) => {
		e.preventDefault();
		const clean = urlInput.trim();
		if (!getSpotifyEmbedUrl(clean)) {
			setError("Paste a valid Spotify playlist, album, or track URL (https://open.spotify.com/playlist/...)");
			return;
		}
		setError("");
		setSavedUrl(clean);
		try {
			localStorage.setItem("octave-spotify-playlist", clean);
			await fetch(`${SITE_CONFIG.backendUrl}/api/settings/spotify`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ url: clean })
			});
		} catch {}
	};
	const handleClear = () => {
		setSavedUrl("");
		setUrlInput("");
		try {
			localStorage.removeItem("octave-spotify-playlist");
		} catch {}
	};
	return /* @__PURE__ */ jsxs("section", {
		id: "spotify-rotation",
		className: `border theme-card ${compact ? "p-5 sm:p-6" : "p-6 sm:p-8"}`,
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex flex-col gap-3 border-b theme-border pb-4 sm:flex-row sm:items-end sm:justify-between",
			children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.18em] text-[#ef0035]",
				children: [/* @__PURE__ */ jsx("span", { className: "inline-block h-2 w-2 rounded-full bg-[#ef0035]" }), /* @__PURE__ */ jsx("span", { children: "OFFICIAL SPOTIFY ROTATION" })]
			}), /* @__PURE__ */ jsx("h3", {
				className: "font-display-octave mt-1 text-2xl leading-none sm:text-3xl",
				children: "LIVE PLAYLIST DESK"
			})] }), embedUrl && /* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ jsx("a", {
					href: savedUrl,
					target: "_blank",
					rel: "noreferrer",
					className: "bg-[#ef0035] px-3.5 py-1.5 font-mono text-[10px] font-bold text-white transition hover:opacity-90",
					children: "SPOTIFY ↗"
				}), !SITE_CONFIG.spotifyPlaylistUrl && /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: handleClear,
					className: "cursor-pointer border theme-border px-3 py-1.5 font-mono text-[10px] font-semibold theme-muted hover:text-[var(--fg-primary)]",
					children: "CHANGE"
				})]
			})]
		}), embedUrl ? /* @__PURE__ */ jsx("div", {
			className: "mt-5 overflow-hidden border theme-border bg-black",
			children: /* @__PURE__ */ jsx("iframe", {
				title: "OCTAVE Spotify Rotation",
				src: embedUrl,
				width: "100%",
				height: compact ? "352" : "420",
				allow: "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture",
				loading: "lazy",
				className: "block w-full border-0"
			})
		}) : /* @__PURE__ */ jsxs("div", {
			className: "mt-5 space-y-4",
			children: [
				/* @__PURE__ */ jsx("p", {
					className: "max-w-2xl text-xs leading-relaxed theme-secondary sm:text-sm",
					children: "No fake placeholder streams—OCTAVE's live playlist module connects directly to your official Spotify URL (or syncs via Backend Studio `:4600`)."
				}),
				/* @__PURE__ */ jsxs("form", {
					onSubmit: handleConnect,
					className: "flex flex-col gap-2.5 sm:flex-row",
					children: [/* @__PURE__ */ jsx("input", {
						type: "url",
						value: urlInput,
						onChange: (e) => setUrlInput(e.target.value),
						placeholder: "https://open.spotify.com/playlist/...",
						"aria-label": "Spotify playlist URL",
						className: "theme-input min-h-[44px] flex-1 border px-4 py-2.5 font-mono text-xs focus:border-[#ef0035] focus:outline-none"
					}), /* @__PURE__ */ jsx("button", {
						type: "submit",
						className: "min-h-[44px] shrink-0 cursor-pointer bg-[#ef0035] px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-white transition hover:opacity-90",
						children: "CONNECT SPOTIFY"
					})]
				}),
				error && /* @__PURE__ */ jsx("p", {
					className: "font-mono text-xs text-[#ef0035]",
					children: error
				})
			]
		})]
	});
}
export { SpotifySection as t };

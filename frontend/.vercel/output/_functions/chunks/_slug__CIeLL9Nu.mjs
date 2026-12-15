import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { D as addAttribute, b as renderTemplate, f as renderComponent, k as unescapeHTML, x as maybeRenderHead } from "./jsx-runtime_Ci6NKa_n.mjs";
import { t as createComponent } from "./astro-component_QMBsm9_r.mjs";
import { t as createAstro } from "./compiler_BqvHDFLe.mjs";
import { n as getEntry, r as render, t as getCollection } from "./_astro_content_BLVGHTPw.mjs";
import { f as getAllEditorialItems, i as fetchWorkerArtists, r as fetchWorkerArtistBySlug, t as $$OctaveLayout } from "./OctaveLayout_D-YzYDpY.mjs";
import { t as SITE_CONFIG } from "./site_uszV9TAc.mjs";
// src/pages/artists/[slug].astro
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
	const workerArtist = slug ? await fetchWorkerArtistBySlug(slug) : null;
	const collectionEntry = !workerArtist && slug ? await getEntry("artists", slug) : null;
	if (!workerArtist && !collectionEntry) return Astro.redirect("/404", 404);
	const Content = (collectionEntry ? await render(collectionEntry) : null)?.Content;
	const entry = workerArtist ? {
		id: workerArtist.slug || slug,
		data: {
			name: workerArtist.name || workerArtist.artist_name || "Artist",
			bio: workerArtist.bio || workerArtist.summary || "",
			portrait: workerArtist.portrait || workerArtist.heroImage || workerArtist.cover_image || "/images/issue-cover.jpg",
			location: workerArtist.location || [workerArtist.city, workerArtist.country].filter(Boolean).join(", ") || "Global",
			genres: Array.isArray(workerArtist.genres) ? workerArtist.genres : workerArtist.genre ? [String(workerArtist.genre)] : ["Music"],
			tier: workerArtist.tier || "FEATURED",
			atmosphereBg: workerArtist.atmosphereBg || "#141414",
			isDemo: false,
			discography: Array.isArray(workerArtist.discography) ? workerArtist.discography : [],
			editorialHtml: workerArtist.editorialHtml || workerArtist.bioHtml || "",
			links: {
				spotify: workerArtist.spotify_url || workerArtist.spotifyUrl,
				bandcamp: workerArtist.bandcamp_url || workerArtist.bandcampUrl,
				appleMusic: workerArtist.apple_music_url || workerArtist.appleMusicUrl
			},
			relatedArtists: Array.isArray(workerArtist.relatedArtists) ? workerArtist.relatedArtists : []
		}
	} : collectionEntry;
	const [allItems, collectionArtists, workerArtists] = await Promise.all([
		getAllEditorialItems(),
		getCollection("artists"),
		fetchWorkerArtists()
	]);
	const linkedStories = allItems.filter((i) => i.artistSlug === entry.id || i.artist?.toLowerCase() === entry.data.name.toLowerCase());
	const relatedArtists = [...collectionArtists.filter((a) => entry.data.relatedArtists.includes(a.id)), ...workerArtists.filter((wa) => wa.slug && wa.slug !== entry.id && entry.data.relatedArtists.includes(wa.slug)).map((wa) => ({
		id: wa.slug,
		data: {
			name: wa.name,
			city: wa.city || "Global",
			genre: wa.genre || "Music",
			portrait: wa.portrait || wa.heroImage || "/images/issue-cover.jpg"
		}
	}))];
	return renderTemplate`${renderComponent($$result, "OctaveLayout", $$OctaveLayout, {
		"title": `${entry.data.name} — Artist Profile | ${SITE_CONFIG.brandName}`,
		"description": entry.data.bio,
		"ogImage": entry.data.portrait,
		"darkHeader": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<header class="relative overflow-hidden text-white"${addAttribute(`background-color: ${entry.data.atmosphereBg || "#141414"}`, "style")}><div data-parallax="28" class="pointer-events-none absolute inset-0 opacity-25"><img${addAttribute(entry.data.portrait, "src")} alt="" class="h-full w-full scale-115 object-cover blur-3xl"></div><div class="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"><div class="grid items-center gap-8 lg:grid-cols-12"><div class="lg:col-span-5"><div class="overflow-hidden border border-white/25 bg-black"><img${addAttribute(entry.data.portrait, "src")}${addAttribute(entry.data.name, "alt")} class="morph-target-hero aspect-[4/5] w-full object-cover"></div></div><div class="min-w-0 lg:col-span-7"><div class="flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold tracking-[0.2em]"><a href="/artists" class="text-white/75 hover:text-[#ef0035]">← ARTISTS</a><span class="bg-[#ef0035] px-2.5 py-0.5 text-white">${entry.data.tier}</span><span>${entry.data.location.toUpperCase()}</span>${entry.data.isDemo && renderTemplate`<span class="border border-white/25 px-2 py-0.5 text-white/70">DEMO PROFILE</span>`}</div><h1 class="font-display-octave mt-4 text-[clamp(2rem,4.5vw,4.1rem)] leading-[0.92]">${entry.data.name}</h1><p class="mt-4 font-editorial text-xl leading-snug text-white/85 sm:text-2xl">${entry.data.bio}</p><div class="mt-5 flex flex-wrap gap-2">${entry.data.genres.map((g) => renderTemplate`<span class="rounded-full border border-white/25 bg-black/25 px-3 py-1 font-mono text-[10px] font-bold">${g.toUpperCase()}</span>`)}</div><div class="mt-7 flex flex-wrap gap-3">${entry.data.links.spotify && renderTemplate`<a${addAttribute(entry.data.links.spotify, "href")} target="_blank" rel="noreferrer" class="min-h-[42px] inline-flex items-center bg-[#ef0035] px-5 font-mono text-xs font-bold text-white hover:bg-white hover:text-black">SPOTIFY ↗</a>`}${entry.data.links.bandcamp && renderTemplate`<a${addAttribute(entry.data.links.bandcamp, "href")} target="_blank" rel="noreferrer" class="min-h-[42px] inline-flex items-center border border-white/30 px-5 font-mono text-xs font-bold text-white hover:bg-white hover:text-black">BANDCAMP ↗</a>`}${entry.data.links.appleMusic && renderTemplate`<a${addAttribute(entry.data.links.appleMusic, "href")} target="_blank" rel="noreferrer" class="min-h-[42px] inline-flex items-center border border-white/30 px-5 font-mono text-xs font-bold text-white hover:bg-white hover:text-black">APPLE MUSIC ↗</a>`}</div></div></div></div></header><section class="theme-page px-4 py-12 sm:px-6 lg:px-8"><div class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12"><div class="lg:col-span-7"><div class="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">DISCOGRAPHY</div><div class="mt-4 divide-y divide-[var(--border-subtle)] border-y theme-border">${entry.data.discography.map((d) => renderTemplate`<div class="flex items-center justify-between gap-4 py-4"><div class="flex items-center gap-4">${d.cover && renderTemplate`<img${addAttribute(d.cover, "src")}${addAttribute(d.title, "alt")} class="h-14 w-14 shrink-0 object-cover" loading="lazy">`}<div><div class="font-display-octave text-xl">${d.title}</div><div class="font-mono text-xs theme-muted">${d.format} · ${d.label}</div></div></div><span class="font-mono text-xs font-bold">${d.year}</span></div>`)}</div><div class="editorial-essay mt-8 font-serif text-lg leading-relaxed">${workerArtist ? renderTemplate`<div>${unescapeHTML(entry.data.editorialHtml || entry.data.bio)}</div>` : Content && renderTemplate`${renderComponent($$result, "Content", Content, {})}`}</div></div><div class="space-y-8 lg:col-span-5"><div><div class="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">INTERVIEWS &amp; REVIEWS</div><div class="mt-4 space-y-3">${linkedStories.map((st) => renderTemplate`<a${addAttribute(st.href, "href")} data-morph-card class="group block border theme-card p-4 transition hover:border-[var(--border-strong)]"><div class="font-mono text-[9px] font-bold tracking-widest text-[#ef0035]">${st.category}</div><div class="font-display-octave mt-1 text-xl group-hover:text-[#ef0035]">${st.title}</div><p class="mt-1 line-clamp-2 text-xs theme-secondary">${st.subheading}</p></a>`)}</div></div>${relatedArtists.length > 0 && renderTemplate`<div><div class="font-mono text-[10px] font-bold tracking-[0.2em] theme-muted">RELATED ARTISTS</div><div class="mt-4 space-y-3">${relatedArtists.map((ra) => renderTemplate`<a${addAttribute(`/artists/${ra.id}`, "href")} data-morph-card class="group flex items-center gap-3 border theme-card p-3 transition hover:border-[var(--border-strong)]"><img${addAttribute(ra.data.portrait, "src")}${addAttribute(ra.data.name, "alt")} class="h-14 w-14 shrink-0 object-cover" loading="lazy"><div><div class="font-display-octave text-lg group-hover:text-[#ef0035]">${ra.data.name}</div><div class="font-mono text-[10px] theme-muted">${ra.data.location}</div></div></a>`)}</div></div>`}</div></div></section>` })}`;
}, "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/artists/[slug].astro", void 0);
var $$file = "E:/Coded Apps/Raga Magazine Website/frontend/src/pages/artists/[slug].astro";
var $$url = "/artists/[slug]";
// \0virtual:astro:page:src/pages/artists/[slug]@_@astro
var page = () => _slug__exports;
export { page };

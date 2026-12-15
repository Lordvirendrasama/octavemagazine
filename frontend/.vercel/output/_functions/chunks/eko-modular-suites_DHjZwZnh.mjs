import "../entry.mjs";
import { m as Fragment, n as createVNode, r as __astro_tag_component__ } from "./jsx-runtime_Ci6NKa_n.mjs";
import "./server_Dfb3oOiv.mjs";
// src/content/reviews/eko-modular-suites.mdx
function _createMdxContent(props) {
	const _components = Object.assign({
		em: "em",
		p: "p"
	}, props.components);
	return createVNode(Fragment, { children: [
		createVNode(_components.p, { children: "Most electronic crossovers force West African percussion onto rigid 16th-note grids. Keyboardist Tunde Okafor flips the signal path: here, the drum commands the machine." }),
		"\n",
		createVNode(_components.p, { children: [
			"Tracking live in Surulere before finishing brass overdubs in South London, the Collective patched acoustic talking drum transients straight into analog CV envelope generators. Every pitch bend on the talking drum visibly wobbles the synthesizer low-pass filter on ",
			createVNode(_components.em, { children: "Third Mainland Pulse" }),
			"."
		] }),
		"\n",
		createVNode(_components.p, { children: [
			"Built for players who dissect patch sheets as closely as groove pocket, ",
			createVNode(_components.em, { children: "Eko Modular Suites" }),
			" turns voltage instability into pure ensemble swing."
		] })
	] });
}
function MDXContent(props = {}) {
	const { wrapper: MDXLayout } = props.components || {};
	return MDXLayout ? createVNode(MDXLayout, Object.assign({}, props, { children: createVNode(_createMdxContent, props) })) : _createMdxContent(props);
}
var frontmatter = {
	"title": "Eko Modular Suites",
	"artist": "Tunde Okafor Collective",
	"label": "Atlantic Current / Lagos",
	"city": "Lagos · London",
	"releaseDate": "2026-11-12",
	"score": 9.1,
	"essential": true,
	"genre": "Afro-Synth / Polyrhythmic Brass",
	"ragaMood": "Analog Poly-Synth & Talking Drum · 122 BPM",
	"prahar": "midnight",
	"bpm": 122,
	"cover": "/images/cover-synth.jpg",
	"author": "Adaeze Nwosu",
	"readTime": "4 MIN READ",
	"excerpt": "Six hardware voices lock into West African timeline patterns without quantize grids—recorded across Lagos and Peckham rehearsal rooms.",
	"keyMoments": [{
		"cue": "Prophet bassline modulation",
		"time": "00:54",
		"description": "Filter cutoff driven by an envelope follower triggered straight from the talking drum contact mic."
	}, {
		"cue": "Trumpet & horn stack",
		"time": "02:39",
		"description": "Close-miked dual brass punches tracked live against raw clock-synced Eurorack Arpeggios."
	}],
	"splitVerdict": {
		"proCritic": "Adaeze Nwosu",
		"proTake": "A rhythmic masterclass: synth patches breathe and slip around the beat like living acoustic percussion.",
		"counterCritic": "Lucas Ferreira",
		"counterTake": "The dense brass compression on Track 03 leaves little headroom for dynamic nuance."
	},
	"tracklist": [
		{
			"no": "01",
			"title": "Third Mainland Pulse",
			"duration": "04:40",
			"highlight": true
		},
		{
			"no": "02",
			"title": "Peckham Midnight Patch",
			"duration": "05:06",
			"highlight": true
		},
		{
			"no": "03",
			"title": "Copper & Voltage",
			"duration": "03:55"
		}
	]
};
function getHeadings() {
	return [];
}
var url = "src/content/reviews/eko-modular-suites.mdx";
var file = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/reviews/eko-modular-suites.mdx";
var Content = (props = {}) => MDXContent({
	...props,
	components: {
		Fragment,
		...props.components
	}
});
Content[Symbol.for("mdx-component")] = true;
Content[Symbol.for("astro.needsHeadRendering")] = !Boolean(frontmatter.layout);
Content.moduleId = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/reviews/eko-modular-suites.mdx";
__astro_tag_component__(Content, "astro:jsx");
export { Content, Content as default, file, frontmatter, getHeadings, url };

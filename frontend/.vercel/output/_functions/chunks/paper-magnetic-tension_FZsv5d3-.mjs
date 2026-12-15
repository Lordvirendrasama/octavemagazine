import "../entry.mjs";
import { m as Fragment, n as createVNode, r as __astro_tag_component__ } from "./jsx-runtime_Ci6NKa_n.mjs";
import "./server_Dfb3oOiv.mjs";
// src/content/reviews/paper-magnetic-tension.mdx
function _createMdxContent(props) {
	const _components = Object.assign({
		em: "em",
		p: "p"
	}, props.components);
	return createVNode(Fragment, { children: [
		createVNode(_components.p, { children: [
			"On ",
			createVNode(_components.em, { children: "Paper & Magnetic Tension" }),
			", pianist Aoi Takahashi refuses to hide the physical mechanics of recording. You hear the creak of the piano bench in the opening bar, followed immediately by a dry cello harmonic rubbing against half-inch magnetic hiss."
		] }),
		"\n",
		createVNode(_components.p, { children: "Working out of a former timber storehouse in Kyoto with engineer Haruto Mori, the quartet routed every acoustic channel through a single twin-track Studer machine without digital compression. When woodwind player Maya Chen enters at 01:18, her breath noise frames the low stereo piano decay instead of masking it." }),
		"\n",
		createVNode(_components.p, { children: [
			"By the closing piece, ",
			createVNode(_components.em, { children: "Felt & Hammer" }),
			", the tape flutter itself becomes rhythmic notation—proof that micro-decisions in mic placement still trump sterile software perfection."
		] })
	] });
}
function MDXContent(props = {}) {
	const { wrapper: MDXLayout } = props.components || {};
	return MDXLayout ? createVNode(MDXLayout, Object.assign({}, props, { children: createVNode(_createMdxContent, props) })) : _createMdxContent(props);
}
var frontmatter = {
	"title": "Paper & Magnetic Tension",
	"artist": "Aoi Takahashi & Kamo Quartet",
	"label": "Koto Editions / Kyoto",
	"city": "Kyoto, JP",
	"releaseDate": "2026-11-24",
	"score": 9.4,
	"essential": true,
	"genre": "Electroacoustic / Chamber Jazz",
	"ragaMood": "Ribbon Piano & Quarter-Inch Tape · 108 BPM",
	"prahar": "dusk",
	"bpm": 108,
	"cover": "/images/cover-studio.jpg",
	"author": "Kenji Sato",
	"readTime": "4 MIN READ",
	"excerpt": "Recorded in one wintry week on an uncalibrated Studer A80, Takahashi pairs felt-dampened upright piano with bowed harmonics and tape flutter.",
	"keyMoments": [{
		"cue": "Prepared damper pedal decay",
		"time": "01:18",
		"description": "Wool mute pressed across low strings feeds directly into a mono ribbon overhead three meters back in oak hall acoustics."
	}, {
		"cue": "Tape splice crossfade",
		"time": "03:46",
		"description": "Two analog loops drift cleanly out of phase until cello pizzicato locks the barline back into 5/4."
	}],
	"splitVerdict": {
		"proCritic": "Kenji Sato",
		"proTake": "Rare acoustic intimacy where the air inside the room behaves like a fifth instrument.",
		"counterCritic": "Hannah Lind",
		"counterTake": "Side two lingers on minimal piano fragments that reward quiet headphones over club systems."
	},
	"tracklist": [
		{
			"no": "01",
			"title": "Kamogawa Dawn Study",
			"duration": "04:22",
			"highlight": true
		},
		{
			"no": "02",
			"title": "Bias Current No. 4",
			"duration": "05:14",
			"highlight": true
		},
		{
			"no": "03",
			"title": "Felt & Hammer",
			"duration": "03:48"
		}
	]
};
function getHeadings() {
	return [];
}
var url = "src/content/reviews/paper-magnetic-tension.mdx";
var file = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/reviews/paper-magnetic-tension.mdx";
var Content = (props = {}) => MDXContent({
	...props,
	components: {
		Fragment,
		...props.components
	}
});
Content[Symbol.for("mdx-component")] = true;
Content[Symbol.for("astro.needsHeadRendering")] = !Boolean(frontmatter.layout);
Content.moduleId = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/reviews/paper-magnetic-tension.mdx";
__astro_tag_component__(Content, "astro:jsx");
export { Content, Content as default, file, frontmatter, getHeadings, url };

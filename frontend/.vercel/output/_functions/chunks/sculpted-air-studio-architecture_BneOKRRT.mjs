import "../entry.mjs";
import { m as Fragment, n as createVNode, r as __astro_tag_component__ } from "./jsx-runtime_Ci6NKa_n.mjs";
import "./server_Dfb3oOiv.mjs";
// src/content/stories/sculpted-air-studio-architecture.mdx
function _createMdxContent(props) {
	const _components = Object.assign({
		code: "code",
		em: "em",
		h2: "h2",
		p: "p",
		strong: "strong"
	}, props.components);
	return createVNode(Fragment, { children: [
		createVNode(_components.p, { children: createVNode(_components.em, { children: "Demonstration editorial interview specimen showcasing OCTAVE Magazine’s longform Q&A format." }) }),
		"\n",
		createVNode(_components.p, { children: "Walking into a modern independent tracking room no longer looks like a museum of million-dollar mixing consoles. Across Lagos, London, and Kyoto, producers are trading isolated vocal booths for timber baffles, open glass partitions, and microphones tuned to capture the room breathing around the take." }),
		"\n",
		createVNode(_components.p, { children: [
			"When we spoke with the editorial production desk behind ",
			createVNode(_components.strong, { children: "Eko Modular Suites" }),
			" (",
			createVNode(_components.code, { children: "demo artist profile" }),
			"), the conversation kept circling back to physical air pressure—how a talking drum transient hits cedar paneling milliseconds before tripping an analog low-pass filter."
		] }),
		"\n",
		createVNode(_components.h2, {
			id: "designing-tension-without-quantizing",
			children: "Designing Tension Without Quantizing"
		}),
		"\n",
		createVNode(_components.p, { children: "By letting acoustic percussion drive modular clock voltage instead of staring at DAW bars, players regain micro-timing variations that software templates routinely erase. Even on digital masters, the room’s natural resonance binds electronic voices to human posture." }),
		"\n",
		createVNode(_components.p, { children: "Every studio featured in Issue 02 shares that same commitment: let the architecture speak first, then press record." })
	] });
}
function MDXContent(props = {}) {
	const { wrapper: MDXLayout } = props.components || {};
	return MDXLayout ? createVNode(MDXLayout, Object.assign({}, props, { children: createVNode(_createMdxContent, props) })) : _createMdxContent(props);
}
var frontmatter = {
	"title": "Sculpted Air: Inside Contemporary Studio Architecture",
	"subheading": "How independent producers in Kyoto, Lagos, and Berlin treat physical room acoustics as an instrument rather than post-production cleanup.",
	"category": "INTERVIEW",
	"subCategory": "STUDIO DIALOGUE",
	"heroImage": "/images/artist-spotlight.jpg",
	"galleryImages": ["/images/cover-studio.jpg", "/images/cover-synth.jpg"],
	"author": "Kenji Sato",
	"authorRole": "Senior Features Editor",
	"publishDate": "2026-12-10",
	"readTime": "6 MIN READ",
	"pullQuote": "You cannot EQ a room out of a sterile synth patch. The walls play every chord alongside you.",
	"artistSlug": "tunde-okafor",
	"issueNumber": 2,
	"featured": true,
	"trending": true,
	"atmosphereBg": "#1c2b24",
	"atmosphereInk": "#ffffff",
	"relatedSlugs": ["bronze-over-timber", "brutalist-listening-dress"],
	"isDemo": true
};
function getHeadings() {
	return [{
		"depth": 2,
		"slug": "designing-tension-without-quantizing",
		"text": "Designing Tension Without Quantizing"
	}];
}
var url = "src/content/stories/sculpted-air-studio-architecture.mdx";
var file = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/stories/sculpted-air-studio-architecture.mdx";
var Content = (props = {}) => MDXContent({
	...props,
	components: {
		Fragment,
		...props.components
	}
});
Content[Symbol.for("mdx-component")] = true;
Content[Symbol.for("astro.needsHeadRendering")] = !Boolean(frontmatter.layout);
Content.moduleId = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/stories/sculpted-air-studio-architecture.mdx";
__astro_tag_component__(Content, "astro:jsx");
export { Content, Content as default, file, frontmatter, getHeadings, url };

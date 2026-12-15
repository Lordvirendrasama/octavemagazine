import "../entry.mjs";
import { m as Fragment, n as createVNode, r as __astro_tag_component__ } from "./jsx-runtime_Ci6NKa_n.mjs";
import "./server_Dfb3oOiv.mjs";
// src/content/stories/bronze-over-timber.mdx
function _createMdxContent(props) {
	const _components = Object.assign({
		em: "em",
		h2: "h2",
		p: "p"
	}, props.components);
	return createVNode(Fragment, { children: [
		createVNode(_components.p, { children: createVNode(_components.em, { children: "Demonstration editorial interview specimen prepared for OCTAVE Magazine." }) }),
		"\n",
		createVNode(_components.p, { children: "For decades, horn sessions have been stereotyped inside midnight basements and smoke-stained clubs. Step into a sunlit Lisbon or São Paulo loft with three brass players and a patinated 1960s tenor horn, however, and an entirely different dynamic emerges." }),
		"\n",
		createVNode(_components.p, { children: "With natural air circulating between tall iron-framed windows and stacks of unlabelled test pressings, ensemble members drop their headphones completely. Breath noise, brass key clicks, and creaking floorboards become part of the groove rather than errors to mute in mixing." }),
		"\n",
		createVNode(_components.h2, {
			id: "the-return-of-single-ribbon-centerpieces",
			children: "The Return of Single-Ribbon Centerpieces"
		}),
		"\n",
		createVNode(_components.p, { children: "Setting up a single bidirectional ribbon microphone in the center of the rug forces every musician to balance their own volume physically—taking one step forward for a solo and leaning back to carry harmonies." })
	] });
}
function MDXContent(props = {}) {
	const { wrapper: MDXLayout } = props.components || {};
	return MDXLayout ? createVNode(MDXLayout, Object.assign({}, props, { children: createVNode(_createMdxContent, props) })) : _createMdxContent(props);
}
var frontmatter = {
	"title": "Bronze Over Timber: Why Late-Night Brass Sounds Different in Daylight",
	"subheading": "A demonstration conversation on vintage ribbon mics, Lisbon sunlight, and leaving software perfection behind.",
	"category": "INTERVIEW",
	"subCategory": "ARTIST PORTRAIT",
	"heroImage": "/images/interview-horn.jpg",
	"galleryImages": ["/images/cover-session.jpg"],
	"author": "Clara Mendes",
	"authorRole": "Music & Scene Editor",
	"publishDate": "2026-12-08",
	"readTime": "5 MIN READ",
	"pullQuote": "Afternoon light changes the way a horn section listens. Nobody forces volume when you can see the wood grain across the floor.",
	"artistSlug": "grupo-rua-nova",
	"issueNumber": 2,
	"featured": true,
	"trending": false,
	"atmosphereBg": "#2e2214",
	"atmosphereInk": "#ffffff",
	"relatedSlugs": ["sculpted-air-studio-architecture", "midnight-stage-lighting"],
	"isDemo": true
};
function getHeadings() {
	return [{
		"depth": 2,
		"slug": "the-return-of-single-ribbon-centerpieces",
		"text": "The Return of Single-Ribbon Centerpieces"
	}];
}
var url = "src/content/stories/bronze-over-timber.mdx";
var file = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/stories/bronze-over-timber.mdx";
var Content = (props = {}) => MDXContent({
	...props,
	components: {
		Fragment,
		...props.components
	}
});
Content[Symbol.for("mdx-component")] = true;
Content[Symbol.for("astro.needsHeadRendering")] = !Boolean(frontmatter.layout);
Content.moduleId = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/stories/bronze-over-timber.mdx";
__astro_tag_component__(Content, "astro:jsx");
export { Content, Content as default, file, frontmatter, getHeadings, url };

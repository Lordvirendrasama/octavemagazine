import "../entry.mjs";
import { m as Fragment, n as createVNode, r as __astro_tag_component__ } from "./jsx-runtime_Ci6NKa_n.mjs";
import "./server_Dfb3oOiv.mjs";
// src/content/stories/brutalist-listening-dress.mdx
function _createMdxContent(props) {
	const _components = Object.assign({
		em: "em",
		h2: "h2",
		p: "p"
	}, props.components);
	return createVNode(Fragment, { children: [
		createVNode(_components.p, { children: createVNode(_components.em, { children: "Demonstration Culture & Design specimen feature for OCTAVE Magazine." }) }),
		"\n",
		createVNode(_components.p, { children: "Step onto an early morning train in Seoul or a wind-swept walkway at London’s Barbican Estate and you spot a distinct visual shorthand among young musicians: structured dark indigo denim, heavy gauge burgundy knitwear, and oversized machined metal headphones framing quiet focus against concrete geometry." }),
		"\n",
		createVNode(_components.p, { children: "Unlike maximalist festival peacocking, this aesthetic borrows directly from industrial hardware ateliers—Braun radios, silver tape transport levers, and architectural acoustics. Clothing functions like acoustic insulation for moving through dense megacities." }),
		"\n",
		createVNode(_components.h2, {
			id: "designing-calm-inside-urban-noise",
			children: "Designing Calm Inside Urban Noise"
		}),
		"\n",
		createVNode(_components.p, { children: "From small-batch listening bars in Shimokitazawa to South London rehearsal collectives, independent youth style in 2026 privileges texture over logos: unbleached linen record sleeves, brushed steel toggles, and garments built for twelve-hour transit days between studio sessions." })
	] });
}
function MDXContent(props = {}) {
	const { wrapper: MDXLayout } = props.components || {};
	return MDXLayout ? createVNode(MDXLayout, Object.assign({}, props, { children: createVNode(_createMdxContent, props) })) : _createMdxContent(props);
}
var frontmatter = {
	"title": "Brutalist Concrete & Knitwear: The Uniform of Solitary Listening",
	"subheading": "Fashion, industrial headphone design, and public transit architecture converge in Asia and Europe's independent youth scenes.",
	"category": "CULTURE",
	"subCategory": "FASHION & DESIGN",
	"heroImage": "/images/culture-fashion.jpg",
	"galleryImages": ["/images/cover-listening.jpg"],
	"author": "Hana Kim",
	"authorRole": "Culture & Visual Director",
	"publishDate": "2026-12-06",
	"readTime": "4 MIN READ",
	"pullQuote": "Brushed aluminum earcups paired with raw wool knitwear signal a shift toward durable, tactile objects in a disposable streaming age.",
	"issueNumber": 2,
	"featured": true,
	"trending": true,
	"atmosphereBg": "#3b1721",
	"atmosphereInk": "#ffffff",
	"relatedSlugs": ["sculpted-air-studio-architecture", "midnight-stage-lighting"],
	"isDemo": true
};
function getHeadings() {
	return [{
		"depth": 2,
		"slug": "designing-calm-inside-urban-noise",
		"text": "Designing Calm Inside Urban Noise"
	}];
}
var url = "src/content/stories/brutalist-listening-dress.mdx";
var file = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/stories/brutalist-listening-dress.mdx";
var Content = (props = {}) => MDXContent({
	...props,
	components: {
		Fragment,
		...props.components
	}
});
Content[Symbol.for("mdx-component")] = true;
Content[Symbol.for("astro.needsHeadRendering")] = !Boolean(frontmatter.layout);
Content.moduleId = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/stories/brutalist-listening-dress.mdx";
__astro_tag_component__(Content, "astro:jsx");
export { Content, Content as default, file, frontmatter, getHeadings, url };

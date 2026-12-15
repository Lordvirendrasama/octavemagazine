import "../entry.mjs";
import { m as Fragment, n as createVNode, r as __astro_tag_component__ } from "./jsx-runtime_Ci6NKa_n.mjs";
import "./server_Dfb3oOiv.mjs";
// src/content/reviews/subterranean-glass.mdx
function _createMdxContent(props) {
	const _components = Object.assign({
		em: "em",
		p: "p"
	}, props.components);
	return createVNode(Fragment, { children: [
		createVNode(_components.p, { children: [
			"Pressed straight to heavyweight translucent wax in Berlin, ",
			createVNode(_components.em, { children: "Subterranean Glass" }),
			" strips dub techno down to raw oak wood, brushed brass, and gravity."
		] }),
		"\n",
		createVNode(_components.p, { children: "Klara Weiss treats sub-bass frequency not as club volume, but architectural weight—etching three minutes of patient double-bass overtones before a single chord stabs through the haze." })
	] });
}
function MDXContent(props = {}) {
	const { wrapper: MDXLayout } = props.components || {};
	return MDXLayout ? createVNode(MDXLayout, Object.assign({}, props, { children: createVNode(_createMdxContent, props) })) : _createMdxContent(props);
}
var frontmatter = {
	"title": "Subterranean Glass",
	"artist": "Klara Weiss Trio",
	"label": "Spree Pressing / Berlin",
	"city": "Berlin, DE",
	"releaseDate": "2026-10-29",
	"score": 8.9,
	"essential": true,
	"genre": "Dub Techno / Acoustic Bass",
	"ragaMood": "Spring Reverb & Bowed Bass · 116 BPM",
	"prahar": "midnight",
	"bpm": 116,
	"cover": "/images/cover-vinyl.jpg",
	"author": "Mateo Silva",
	"readTime": "3 MIN READ",
	"excerpt": "Minimalist smoked-vinyl pressure crafted with live upright bass arcs, brushed snare patterns, and custom spring tanks in Kreuzberg.",
	"keyMoments": [{
		"cue": "Sub-octave bow sustain",
		"time": "01:55",
		"description": "Deep E-string acoustic resonance feeding a physical four-foot steel tank without digital shimmer."
	}],
	"tracklist": [{
		"no": "01",
		"title": "Concrete Acoustic 01",
		"duration": "06:14",
		"highlight": true
	}, {
		"no": "02",
		"title": "Lathe Cut No. 7",
		"duration": "05:40"
	}]
};
function getHeadings() {
	return [];
}
var url = "src/content/reviews/subterranean-glass.mdx";
var file = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/reviews/subterranean-glass.mdx";
var Content = (props = {}) => MDXContent({
	...props,
	components: {
		Fragment,
		...props.components
	}
});
Content[Symbol.for("mdx-component")] = true;
Content[Symbol.for("astro.needsHeadRendering")] = !Boolean(frontmatter.layout);
Content.moduleId = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/reviews/subterranean-glass.mdx";
__astro_tag_component__(Content, "astro:jsx");
export { Content, Content as default, file, frontmatter, getHeadings, url };

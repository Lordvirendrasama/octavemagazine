import "../entry.mjs";
import { m as Fragment, n as createVNode, r as __astro_tag_component__ } from "./jsx-runtime_Ci6NKa_n.mjs";
import "./server_Dfb3oOiv.mjs";
// src/content/stories/midnight-stage-lighting.mdx
function _createMdxContent(props) {
	const _components = Object.assign({
		em: "em",
		h2: "h2",
		p: "p"
	}, props.components);
	return createVNode(Fragment, { children: [
		createVNode(_components.p, { children: createVNode(_components.em, { children: "Demonstration Culture & Photography showcase article for OCTAVE Magazine." }) }),
		"\n",
		createVNode(_components.p, { children: "Walk away from mega-corporate festival mainstages clogged with sponsored LED monoliths and toward boutique nocturnal stages framed by live pine canopy, and light itself slows down." }),
		"\n",
		createVNode(_components.p, { children: "Replacing strobing visual overload with restrained emerald washes, tungsten amber backlights, and razor-sharp violet beams allows 1,200 spectators to focus simultaneously on musicians’ hands, cymbal shimmer, and silhouettes rising through evening mist." }),
		"\n",
		createVNode(_components.h2, {
			id: "shooting-natural-color-after-midnight",
			children: "Shooting Natural Color After Midnight"
		}),
		"\n",
		createVNode(_components.p, { children: "Photographers covering these outdoor stages are abandoning harsh on-camera flash in favor of high-latitude cinema stocks and fast 35mm primes that preserve real shadows alongside saturated stage color." })
	] });
}
function MDXContent(props = {}) {
	const { wrapper: MDXLayout } = props.components || {};
	return MDXLayout ? createVNode(MDXLayout, Object.assign({}, props, { children: createVNode(_createMdxContent, props) })) : _createMdxContent(props);
}
var frontmatter = {
	"title": "Chromatic Haze: Architectural Light Craft at Midnight Forest Festivals",
	"subheading": "How independent lighting directors are treating open-air woodland stages like moving sculptural galleries.",
	"category": "CULTURE",
	"subCategory": "FILM & PHOTOGRAPHY",
	"heroImage": "/images/festival-stage.jpg",
	"galleryImages": ["/images/cover-session.jpg"],
	"author": "Mateo Silva",
	"authorRole": "Visual & Stage Critic",
	"publishDate": "2026-12-04",
	"readTime": "4 MIN READ",
	"pullQuote": "When violet and emerald beams slice cleanly through pines without LED wall advertisements, the band looks sculptural again.",
	"issueNumber": 2,
	"featured": false,
	"trending": true,
	"atmosphereBg": "#12132e",
	"atmosphereInk": "#ffffff",
	"relatedSlugs": ["brutalist-listening-dress", "tape-renaissance-report"],
	"isDemo": true
};
function getHeadings() {
	return [{
		"depth": 2,
		"slug": "shooting-natural-color-after-midnight",
		"text": "Shooting Natural Color After Midnight"
	}];
}
var url = "src/content/stories/midnight-stage-lighting.mdx";
var file = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/stories/midnight-stage-lighting.mdx";
var Content = (props = {}) => MDXContent({
	...props,
	components: {
		Fragment,
		...props.components
	}
});
Content[Symbol.for("mdx-component")] = true;
Content[Symbol.for("astro.needsHeadRendering")] = !Boolean(frontmatter.layout);
Content.moduleId = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/stories/midnight-stage-lighting.mdx";
__astro_tag_component__(Content, "astro:jsx");
export { Content, Content as default, file, frontmatter, getHeadings, url };

import "../entry.mjs";
import { m as Fragment, n as createVNode, r as __astro_tag_component__ } from "./jsx-runtime_Ci6NKa_n.mjs";
import "./server_Dfb3oOiv.mjs";
// src/content/stories/tape-renaissance-report.mdx
function _createMdxContent(props) {
	const _components = Object.assign({
		em: "em",
		p: "p"
	}, props.components);
	return createVNode(Fragment, { children: [
		createVNode(_components.p, { children: createVNode(_components.em, { children: "Demonstration Music News dispatch specimen illustrating OCTAVE News layout." }) }),
		"\n",
		createVNode(_components.p, { children: "Independent musicians are bypassing multi-month major-plant backlogs by partnering directly with regional lathe cutters and boutique pressing houses specializing in 150-to-500-copy runs." }),
		"\n",
		createVNode(_components.p, { children: "Cutting engineers in Berlin and Kyoto report strong demand for natural uncompressed dynamics tailored to listening bars and audiophile headphones, paired with tactile heavy paper jackets requiring zero plastic lamination." })
	] });
}
function MDXContent(props = {}) {
	const { wrapper: MDXLayout } = props.components || {};
	return MDXLayout ? createVNode(MDXLayout, Object.assign({}, props, { children: createVNode(_createMdxContent, props) })) : _createMdxContent(props);
}
var frontmatter = {
	"title": "Quarter-Inch Dispatch: Global Mastering Houses Report Rising Vinyl & Reel Demand",
	"subheading": "Across Berlin, Kyoto, and Montreal, boutique cutting engineers are adding second lathes for self-released artists.",
	"category": "NEWS",
	"subCategory": "MUSIC INDUSTRY",
	"heroImage": "/images/cover-vinyl.jpg",
	"galleryImages": ["/images/cover-studio.jpg"],
	"author": "OCTAVE Wire Desk",
	"authorRole": "News Desk",
	"publishDate": "2026-12-11",
	"readTime": "3 MIN READ",
	"pullQuote": "Small-run translucent pressings ordered directly by 300-capacity scenes now account for over half our winter mastering calendar.",
	"artistSlug": "klara-weiss-trio",
	"issueNumber": 2,
	"featured": false,
	"trending": true,
	"atmosphereBg": "#18181b",
	"atmosphereInk": "#ffffff",
	"relatedSlugs": ["sculpted-air-studio-architecture", "brutalist-listening-dress"],
	"isDemo": true
};
function getHeadings() {
	return [];
}
var url = "src/content/stories/tape-renaissance-report.mdx";
var file = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/stories/tape-renaissance-report.mdx";
var Content = (props = {}) => MDXContent({
	...props,
	components: {
		Fragment,
		...props.components
	}
});
Content[Symbol.for("mdx-component")] = true;
Content[Symbol.for("astro.needsHeadRendering")] = !Boolean(frontmatter.layout);
Content.moduleId = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/stories/tape-renaissance-report.mdx";
__astro_tag_component__(Content, "astro:jsx");
export { Content, Content as default, file, frontmatter, getHeadings, url };

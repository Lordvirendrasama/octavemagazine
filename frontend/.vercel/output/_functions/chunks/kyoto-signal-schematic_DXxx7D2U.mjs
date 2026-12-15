import "../entry.mjs";
import { m as Fragment, n as createVNode, r as __astro_tag_component__ } from "./jsx-runtime_Ci6NKa_n.mjs";
import "./server_Dfb3oOiv.mjs";
// src/content/stories/kyoto-signal-schematic.mdx
function _createMdxContent(props) {
	const _components = Object.assign({
		em: "em",
		p: "p"
	}, props.components);
	return createVNode(Fragment, { children: [
		createVNode(_components.p, { children: createVNode(_components.em, { children: "Demonstration Deep-Dive Feature specimen prepared for OCTAVE Magazine." }) }),
		"\n",
		createVNode(_components.p, { children: [
			"Stepping off Kamogawa riverbank into a quiet wooden annex tuned by hand with cedar slats, pianist and composer Aoi Takahashi mapped out every microphone distance using brass plumb lines before tracking a single note of ",
			createVNode(_components.em, { children: "Paper & Magnetic Tension" }),
			"."
		] }),
		"\n",
		createVNode(_components.p, { children: "By keeping signal chains short—felt-damped hammers into a single ribbon transducer, straight onto uncalibrated quarter-inch oxide tape—the ensemble captures both intimate delicacy and rich analog saturation across every dynamic swell." })
	] });
}
function MDXContent(props = {}) {
	const { wrapper: MDXLayout } = props.components || {};
	return MDXLayout ? createVNode(MDXLayout, Object.assign({}, props, { children: createVNode(_createMdxContent, props) })) : _createMdxContent(props);
}
var frontmatter = {
	"title": "Open-Reel Craft: Inside Aoi Takahashi's Kyoto Recording Notes",
	"subheading": "Field report and signal schematic behind the studio release of Paper & Magnetic Tension.",
	"category": "FEATURE",
	"subCategory": "ELECTRONIC & ACOUSTIC",
	"heroImage": "/images/cover-studio.jpg",
	"galleryImages": ["/images/cover-vinyl.jpg"],
	"author": "Kenji Sato",
	"authorRole": "Tokyo Desk",
	"publishDate": "2026-12-09",
	"readTime": "5 MIN READ",
	"pullQuote": "Wool muting on piano strings reveals textures inside tape distortion no plug-in models accurately.",
	"artistSlug": "aoi-takahashi",
	"issueNumber": 2,
	"featured": true,
	"trending": false,
	"atmosphereBg": "#1f1f23",
	"atmosphereInk": "#ffffff",
	"relatedSlugs": ["bronze-over-timber", "tape-renaissance-report"],
	"isDemo": true
};
function getHeadings() {
	return [];
}
var url = "src/content/stories/kyoto-signal-schematic.mdx";
var file = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/stories/kyoto-signal-schematic.mdx";
var Content = (props = {}) => MDXContent({
	...props,
	components: {
		Fragment,
		...props.components
	}
});
Content[Symbol.for("mdx-component")] = true;
Content[Symbol.for("astro.needsHeadRendering")] = !Boolean(frontmatter.layout);
Content.moduleId = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/stories/kyoto-signal-schematic.mdx";
__astro_tag_component__(Content, "astro:jsx");
export { Content, Content as default, file, frontmatter, getHeadings, url };

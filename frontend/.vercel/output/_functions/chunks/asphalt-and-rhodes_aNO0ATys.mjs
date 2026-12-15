import "../entry.mjs";
import { m as Fragment, n as createVNode, r as __astro_tag_component__ } from "./jsx-runtime_Ci6NKa_n.mjs";
import "./server_Dfb3oOiv.mjs";
// src/content/reviews/asphalt-and-rhodes.mdx
function _createMdxContent(props) {
	const _components = Object.assign({
		em: "em",
		p: "p"
	}, props.components);
	return createVNode(Fragment, { children: [
		createVNode(_components.p, { children: "Tracking live around a vintage RCA ribbon centerpiece with zero vocal isolation booths, Grupo Rua Nova turn a bustling São Paulo loft into a crisp morning horn conservatory." }),
		"\n",
		createVNode(_components.p, { children: [
			"The Rhodes tine growl on ",
			createVNode(_components.em, { children: "Avenida Breakdown" }),
			" anchors shifting 2/4 percussive accents with effortless sunlit swagger."
		] })
	] });
}
function MDXContent(props = {}) {
	const { wrapper: MDXLayout } = props.components || {};
	return MDXLayout ? createVNode(MDXLayout, Object.assign({}, props, { children: createVNode(_createMdxContent, props) })) : _createMdxContent(props);
}
var frontmatter = {
	"title": "Asphalt & Rhodes",
	"artist": "Grupo Rua Nova",
	"label": "Paulista Wax / São Paulo",
	"city": "São Paulo, BR",
	"releaseDate": "2026-10-12",
	"score": 8.6,
	"essential": false,
	"genre": "Samba Jazz / Fender Rhodes",
	"ragaMood": "Suitcase Rhodes & Cuica · 114 BPM",
	"prahar": "daylight",
	"bpm": 114,
	"cover": "/images/cover-session.jpg",
	"author": "Clara Mendes",
	"readTime": "3 MIN READ",
	"excerpt": "Sunlight slicing through vintage tube preamps as four Brazilian session veterans track live samba jazz straight to stereo.",
	"tracklist": [{
		"no": "01",
		"title": "Avenida Breakdown",
		"duration": "04:12",
		"highlight": true
	}, {
		"no": "02",
		"title": "Morning Concrete",
		"duration": "03:49"
	}]
};
function getHeadings() {
	return [];
}
var url = "src/content/reviews/asphalt-and-rhodes.mdx";
var file = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/reviews/asphalt-and-rhodes.mdx";
var Content = (props = {}) => MDXContent({
	...props,
	components: {
		Fragment,
		...props.components
	}
});
Content[Symbol.for("mdx-component")] = true;
Content[Symbol.for("astro.needsHeadRendering")] = !Boolean(frontmatter.layout);
Content.moduleId = "E:/Coded Apps/Raga Magazine Website/frontend/src/content/reviews/asphalt-and-rhodes.mdx";
__astro_tag_component__(Content, "astro:jsx");
export { Content, Content as default, file, frontmatter, getHeadings, url };

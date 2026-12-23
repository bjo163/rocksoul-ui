import "react";
import { Attachment as e, AttachmentContent as t, AttachmentDescription as n, AttachmentGroup as r, AttachmentMedia as i, AttachmentTitle as a } from "../ui/attachment.js";
import { t as o } from "../../cn-T5aAJ5N8.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
// src/components/organisms/attachment-list.tsx
function l({ items: l, orientation: u = "horizontal", className: d, ...f }) {
	return /* @__PURE__ */ s(r, {
		"data-slot": "attachment-list",
		className: o(u === "vertical" && "flex-col overflow-visible", d),
		...f,
		children: l.map((r) => /* @__PURE__ */ c(e, {
			state: r.state,
			orientation: u,
			className: u === "vertical" ? "w-full" : void 0,
			children: [
				/* @__PURE__ */ s(i, {
					variant: r.media ? "image" : "icon",
					children: r.media
				}),
				/* @__PURE__ */ c(t, { children: [/* @__PURE__ */ s(a, { children: r.name }), r.description ? /* @__PURE__ */ s(n, { children: r.description }) : null] }),
				r.actions
			]
		}, r.id))
	});
}
export { l as AttachmentList };

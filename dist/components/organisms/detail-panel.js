import "react";
import { Card as e, CardContent as t, CardDescription as n, CardHeader as r, CardTitle as i } from "../ui/card.js";
import { Button as a } from "../ui/button.js";
import { t as o } from "../../cn-T5aAJ5N8.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
// src/components/organisms/detail-panel.tsx
function l({ title: l, description: u, actions: d, onClose: f, closeLabel: p = "Close", className: m, children: h, ...g }) {
	return /* @__PURE__ */ c(e, {
		"data-slot": "detail-panel",
		className: o("min-w-0", m),
		...g,
		children: [(l || u || d || f) && /* @__PURE__ */ c(r, { children: [/* @__PURE__ */ c("div", {
			className: "min-w-0",
			children: [l ? /* @__PURE__ */ s(i, {
				className: "truncate",
				children: l
			}) : null, u ? /* @__PURE__ */ s(n, { children: u }) : null]
		}), (d || f) && /* @__PURE__ */ c("div", {
			className: "flex items-center gap-2",
			children: [d, f ? /* @__PURE__ */ s(a, {
				type: "button",
				variant: "ghost",
				size: "sm",
				onClick: f,
				children: p
			}) : null]
		})] }), /* @__PURE__ */ s(t, { children: h })]
	});
}
export { l as DetailPanel };

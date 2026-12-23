"use client";
import "react";
import { Button as e } from "../ui/button.js";
import { ButtonGroup as t } from "../ui/button-group.js";
import { ChevronDownIcon as n } from "../ui/icons.js";
import { DropdownMenu as r, DropdownMenuContent as i, DropdownMenuItem as a, DropdownMenuTrigger as o } from "../ui/dropdown-menu.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
// src/components/molecules/split-button.tsx
function l({ children: l, items: u, ...d }) {
	return /* @__PURE__ */ c(t, {
		"data-slot": "split-button",
		children: [/* @__PURE__ */ s(e, {
			...d,
			children: l
		}), /* @__PURE__ */ c(r, { children: [/* @__PURE__ */ s(o, {
			asChild: !0,
			children: /* @__PURE__ */ s(e, {
				...d,
				"aria-label": "More actions",
				size: "icon-sm",
				children: /* @__PURE__ */ s(n, { "aria-hidden": "true" })
			})
		}), /* @__PURE__ */ s(i, {
			align: "end",
			children: u.map((e, t) => /* @__PURE__ */ s(a, {
				disabled: e.disabled,
				onSelect: e.onSelect,
				children: e.label
			}, t))
		})] })]
	});
}
export { l as SplitButton };

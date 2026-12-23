import * as e from "react";
import { t } from "../../cn-T5aAJ5N8.js";
import { Button as n } from "../ui/button.js";
import { Input as r } from "../ui/input.js";
import { SearchIcon as i, XIcon as a } from "../ui/icons.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
// src/components/molecules/search-input.tsx
var c = e.forwardRef(({ className: e, value: c, defaultValue: l, onClear: u, clearLabel: d = "Clear search", ...f }, p) => {
	let m = c === void 0 ? l !== void 0 && String(l).length > 0 : String(c).length > 0;
	return /* @__PURE__ */ s("div", {
		className: "relative w-full",
		"data-slot": "search-input",
		children: [
			/* @__PURE__ */ o(i, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
			/* @__PURE__ */ o(r, {
				ref: p,
				type: "search",
				value: c,
				defaultValue: l,
				className: t("pl-9", m && u && "pr-9", e),
				...f
			}),
			m && u ? /* @__PURE__ */ o(n, {
				type: "button",
				variant: "ghost",
				size: "icon",
				className: "absolute right-1 top-1/2 size-7 -translate-y-1/2",
				onClick: u,
				"aria-label": d,
				children: /* @__PURE__ */ o(a, { className: "size-4" })
			}) : null
		]
	});
});
c.displayName = "SearchInput";
export { c as SearchInput };

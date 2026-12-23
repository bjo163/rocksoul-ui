"use client";
import * as e from "react";
import { Button as t } from "../ui/button.js";
import { CheckIcon as n } from "../ui/icons.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/molecules/copy-button.tsx
var a = e.forwardRef(({ value: a, copiedLabel: o = "Copied", copyLabel: s = "Copy", onCopied: c, children: l, onClick: u, ...d }, f) => {
	let [p, m] = e.useState(!1), h = e.useRef(void 0);
	e.useEffect(() => () => {
		h.current && clearTimeout(h.current);
	}, []);
	let g = async (e) => {
		u?.(e), e.defaultPrevented || (await navigator.clipboard?.writeText(a), m(!0), c?.(), h.current = setTimeout(() => m(!1), 2e3));
	};
	return /* @__PURE__ */ i(t, {
		ref: f,
		type: "button",
		"aria-label": p ? o : s,
		...d,
		onClick: g,
		children: [p ? /* @__PURE__ */ r(n, { "aria-hidden": "true" }) : null, l ?? (p ? o : s)]
	});
});
a.displayName = "CopyButton";
export { a as CopyButton };

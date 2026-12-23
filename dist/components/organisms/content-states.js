import "react";
import { Button as e } from "../ui/button.js";
import { Empty as t, EmptyContent as n, EmptyDescription as r, EmptyHeader as i, EmptyMedia as a, EmptyTitle as o } from "../ui/empty.js";
import { Spinner as s } from "../ui/spinner.js";
import { t as c } from "../../cn-T5aAJ5N8.js";
import { Fragment as l, jsx as u, jsxs as d } from "react/jsx-runtime";
// src/components/organisms/content-states.tsx
function f({ title: e, description: s, icon: l, action: f, className: p, ...m }) {
	return /* @__PURE__ */ d(t, {
		className: c("min-h-48", p),
		...m,
		children: [
			l ? /* @__PURE__ */ u(a, {
				variant: "icon",
				children: l
			}) : null,
			/* @__PURE__ */ d(i, { children: [/* @__PURE__ */ u(o, { children: e }), s ? /* @__PURE__ */ u(r, { children: s }) : null] }),
			f ? /* @__PURE__ */ u(n, { children: f }) : null
		]
	});
}
function p(e) {
	return /* @__PURE__ */ u(f, {
		"data-slot": "empty-state",
		...e
	});
}
function m({ onRetry: t, retryLabel: n = "Try again", action: r, ...i }) {
	return /* @__PURE__ */ u(f, {
		"data-slot": "error-state",
		action: /* @__PURE__ */ d(l, { children: [t ? /* @__PURE__ */ u(e, {
			type: "button",
			onClick: t,
			children: n
		}) : null, r] }),
		...i
	});
}
function h({ label: e = "Loading", ...t }) {
	return /* @__PURE__ */ u(f, {
		"data-slot": "loading-state",
		icon: /* @__PURE__ */ u(s, { "aria-label": e }),
		...t
	});
}
export { f as ContentState, p as EmptyState, m as ErrorState, h as LoadingState };

import "react";
import { t as e } from "../../cn-T5aAJ5N8.js";
import { ChevronRight as t, MoreHorizontal as n } from "./icons.js";
import { Slot as r } from "radix-ui";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/ui/breadcrumb.tsx
function o({ ...e }) {
	return /* @__PURE__ */ i("nav", {
		"aria-label": "breadcrumb",
		"data-slot": "breadcrumb",
		...e
	});
}
function s({ className: t, ...n }) {
	return /* @__PURE__ */ i("ol", {
		"data-slot": "breadcrumb-list",
		className: e("flex flex-wrap items-center gap-1.5 text-sm break-words text-muted-foreground sm:gap-2.5", t),
		...n
	});
}
function c({ className: t, ...n }) {
	return /* @__PURE__ */ i("li", {
		"data-slot": "breadcrumb-item",
		className: e("inline-flex items-center gap-1.5", t),
		...n
	});
}
function l({ asChild: t, className: n, ...a }) {
	let o = t ? r.Root : "a";
	return /* @__PURE__ */ i(o, {
		"data-slot": "breadcrumb-link",
		className: e("transition-colors hover:text-foreground", n),
		...a
	});
}
function u({ className: t, ...n }) {
	return /* @__PURE__ */ i("span", {
		"data-slot": "breadcrumb-page",
		role: "link",
		"aria-disabled": "true",
		"aria-current": "page",
		className: e("font-normal text-foreground", t),
		...n
	});
}
function d({ children: n, className: r, ...a }) {
	return /* @__PURE__ */ i("li", {
		"data-slot": "breadcrumb-separator",
		role: "presentation",
		"aria-hidden": "true",
		className: e("[&>svg]:size-3.5", r),
		...a,
		children: n ?? /* @__PURE__ */ i(t, {})
	});
}
function f({ className: t, ...r }) {
	return /* @__PURE__ */ a("span", {
		"data-slot": "breadcrumb-ellipsis",
		role: "presentation",
		"aria-hidden": "true",
		className: e("flex size-9 items-center justify-center", t),
		...r,
		children: [/* @__PURE__ */ i(n, { className: "size-4" }), /* @__PURE__ */ i("span", {
			className: "sr-only",
			children: "More"
		})]
	});
}
export { o as Breadcrumb, f as BreadcrumbEllipsis, c as BreadcrumbItem, l as BreadcrumbLink, s as BreadcrumbList, u as BreadcrumbPage, d as BreadcrumbSeparator };

import "react";
import { cva as e } from "class-variance-authority";
import { t } from "../../cn-T5aAJ5N8.js";
import { Slot as n } from "radix-ui";
import { Separator as r } from "./separator.js";
import { jsx as i } from "react/jsx-runtime";
// src/components/ui/item.tsx
function a({ className: e, ...n }) {
	return /* @__PURE__ */ i("div", {
		role: "list",
		"data-slot": "item-group",
		className: t("group/item-group flex flex-col", e),
		...n
	});
}
function o({ className: e, ...n }) {
	return /* @__PURE__ */ i(r, {
		"data-slot": "item-separator",
		orientation: "horizontal",
		className: t("my-0", e),
		...n
	});
}
var s = e("group/item flex flex-wrap items-center rounded-none border border-transparent text-sm transition-colors duration-100 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [a]:transition-colors [a]:hover:bg-accent/50", {
	variants: {
		variant: {
			default: "bg-transparent",
			outline: "border-border",
			muted: "bg-muted/50"
		},
		size: {
			default: "gap-4 p-4",
			sm: "gap-2.5 px-4 py-3"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function c({ className: e, variant: r = "default", size: a = "default", asChild: o = !1, ...c }) {
	let l = o ? n.Root : "div";
	return /* @__PURE__ */ i(l, {
		"data-slot": "item",
		"data-variant": r,
		"data-size": a,
		className: t(s({
			variant: r,
			size: a,
			className: e
		})),
		...c
	});
}
var l = e("flex shrink-0 items-center justify-center gap-2 group-has-[[data-slot=item-description]]/item:translate-y-0.5 group-has-[[data-slot=item-description]]/item:self-start [&_svg]:pointer-events-none", {
	variants: { variant: {
		default: "bg-transparent",
		icon: "size-8 rounded-none border bg-muted [&_svg:not([class*='size-'])]:size-4",
		image: "size-10 overflow-hidden rounded-none [&_img]:size-full [&_img]:object-cover"
	} },
	defaultVariants: { variant: "default" }
});
function u({ className: e, variant: n = "default", ...r }) {
	return /* @__PURE__ */ i("div", {
		"data-slot": "item-media",
		"data-variant": n,
		className: t(l({
			variant: n,
			className: e
		})),
		...r
	});
}
function d({ className: e, ...n }) {
	return /* @__PURE__ */ i("div", {
		"data-slot": "item-content",
		className: t("flex flex-1 flex-col gap-1 [&+[data-slot=item-content]]:flex-none", e),
		...n
	});
}
function f({ className: e, ...n }) {
	return /* @__PURE__ */ i("div", {
		"data-slot": "item-title",
		className: t("flex w-fit items-center gap-2 text-sm leading-snug font-medium", e),
		...n
	});
}
function p({ className: e, ...n }) {
	return /* @__PURE__ */ i("p", {
		"data-slot": "item-description",
		className: t("line-clamp-2 text-sm leading-normal font-normal text-balance text-muted-foreground", "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary", e),
		...n
	});
}
function m({ className: e, ...n }) {
	return /* @__PURE__ */ i("div", {
		"data-slot": "item-actions",
		className: t("flex items-center gap-2", e),
		...n
	});
}
function h({ className: e, ...n }) {
	return /* @__PURE__ */ i("div", {
		"data-slot": "item-header",
		className: t("flex basis-full items-center justify-between gap-2", e),
		...n
	});
}
function g({ className: e, ...n }) {
	return /* @__PURE__ */ i("div", {
		"data-slot": "item-footer",
		className: t("flex basis-full items-center justify-between gap-2", e),
		...n
	});
}
export { c as Item, m as ItemActions, d as ItemContent, p as ItemDescription, g as ItemFooter, a as ItemGroup, h as ItemHeader, u as ItemMedia, o as ItemSeparator, f as ItemTitle };

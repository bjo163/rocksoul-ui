"use client";
import "react";
import { t as e } from "../../cn-T5aAJ5N8.js";
import { Popover as t } from "radix-ui";
import { jsx as n } from "react/jsx-runtime";
// src/components/ui/popover.tsx
function r({ ...e }) {
	return /* @__PURE__ */ n(t.Root, {
		"data-slot": "popover",
		...e
	});
}
function i({ ...e }) {
	return /* @__PURE__ */ n(t.Trigger, {
		"data-slot": "popover-trigger",
		...e
	});
}
function a({ className: r, align: i = "center", sideOffset: a = 4, ...o }) {
	return /* @__PURE__ */ n(t.Portal, { children: /* @__PURE__ */ n(t.Content, {
		"data-slot": "popover-content",
		align: i,
		sideOffset: a,
		className: e("z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-none border bg-popover p-4 text-popover-foreground shadow-md outline-hidden data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95", r),
		...o
	}) });
}
function o({ ...e }) {
	return /* @__PURE__ */ n(t.Anchor, {
		"data-slot": "popover-anchor",
		...e
	});
}
function s({ className: t, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "popover-header",
		className: e("flex flex-col gap-1 text-sm", t),
		...r
	});
}
function c({ className: t, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "popover-title",
		className: e("font-medium", t),
		...r
	});
}
function l({ className: t, ...r }) {
	return /* @__PURE__ */ n("p", {
		"data-slot": "popover-description",
		className: e("text-muted-foreground", t),
		...r
	});
}
export { r as Popover, o as PopoverAnchor, a as PopoverContent, l as PopoverDescription, s as PopoverHeader, c as PopoverTitle, i as PopoverTrigger };

"use client";
import "react";
import { t as e } from "../../cn-T5aAJ5N8.js";
import { Tooltip as t } from "radix-ui";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
// src/components/ui/tooltip.tsx
function i({ delayDuration: e = 0, ...r }) {
	return /* @__PURE__ */ n(t.Provider, {
		"data-slot": "tooltip-provider",
		delayDuration: e,
		...r
	});
}
function a({ ...e }) {
	return /* @__PURE__ */ n(t.Root, {
		"data-slot": "tooltip",
		...e
	});
}
function o({ ...e }) {
	return /* @__PURE__ */ n(t.Trigger, {
		"data-slot": "tooltip-trigger",
		...e
	});
}
function s({ className: i, sideOffset: a = 0, children: o, ...s }) {
	return /* @__PURE__ */ n(t.Portal, { children: /* @__PURE__ */ r(t.Content, {
		"data-slot": "tooltip-content",
		sideOffset: a,
		className: e("z-50 w-fit origin-(--radix-tooltip-content-transform-origin) animate-in rounded-none bg-foreground px-3 py-1.5 text-xs text-balance text-background fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", i),
		...s,
		children: [o, /* @__PURE__ */ n(t.Arrow, { className: "z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground" })]
	}) });
}
export { a as Tooltip, s as TooltipContent, i as TooltipProvider, o as TooltipTrigger };

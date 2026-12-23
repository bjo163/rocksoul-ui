"use client";
import "react";
import { t as e } from "../../cn-T5aAJ5N8.js";
import { ScrollArea as t } from "radix-ui";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
// src/components/ui/scroll-area.tsx
function i({ className: i, children: o, ...s }) {
	return /* @__PURE__ */ r(t.Root, {
		"data-slot": "scroll-area",
		className: e("relative", i),
		...s,
		children: [
			/* @__PURE__ */ n(t.Viewport, {
				"data-slot": "scroll-area-viewport",
				className: "size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1",
				children: o
			}),
			/* @__PURE__ */ n(a, {}),
			/* @__PURE__ */ n(t.Corner, {})
		]
	});
}
function a({ className: r, orientation: i = "vertical", ...a }) {
	return /* @__PURE__ */ n(t.ScrollAreaScrollbar, {
		"data-slot": "scroll-area-scrollbar",
		orientation: i,
		className: e("flex touch-none p-px transition-colors select-none", i === "vertical" && "h-full w-2.5 border-l border-l-transparent", i === "horizontal" && "h-2.5 flex-col border-t border-t-transparent", r),
		...a,
		children: /* @__PURE__ */ n(t.ScrollAreaThumb, {
			"data-slot": "scroll-area-thumb",
			className: "relative flex-1 rounded-full bg-border"
		})
	});
}
export { i as ScrollArea, a as ScrollBar };

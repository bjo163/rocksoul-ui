"use client";
import "react";
import { t as e } from "../../cn-T5aAJ5N8.js";
import { Separator as t } from "radix-ui";
import { jsx as n } from "react/jsx-runtime";
// src/components/ui/separator.tsx
function r({ className: r, orientation: i = "horizontal", decorative: a = !0, ...o }) {
	return /* @__PURE__ */ n(t.Root, {
		"data-slot": "separator",
		decorative: a,
		orientation: i,
		className: e("shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px", r),
		...o
	});
}
export { r as Separator };

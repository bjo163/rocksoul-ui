"use client";
import "react";
import { t as e } from "../../cn-T5aAJ5N8.js";
import { Progress as t } from "radix-ui";
import { jsx as n } from "react/jsx-runtime";
// src/components/ui/progress.tsx
function r({ className: r, value: i, ...a }) {
	return /* @__PURE__ */ n(t.Root, {
		"data-slot": "progress",
		className: e("relative h-2 w-full overflow-hidden rounded-full bg-primary/20", r),
		...a,
		children: /* @__PURE__ */ n(t.Indicator, {
			"data-slot": "progress-indicator",
			className: "h-full w-full flex-1 bg-primary transition-all",
			style: { transform: `translateX(-${100 - (i || 0)}%)` }
		})
	});
}
export { r as Progress };

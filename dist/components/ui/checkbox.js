"use client";
import "react";
import { t as e } from "../../cn-T5aAJ5N8.js";
import { CheckIcon as t } from "./icons.js";
import { Checkbox as n } from "radix-ui";
import { jsx as r } from "react/jsx-runtime";
// src/components/ui/checkbox.tsx
function i({ className: i, ...a }) {
	return /* @__PURE__ */ r(n.Root, {
		"data-slot": "checkbox",
		className: e("peer size-4 shrink-0 rounded-[4px] border border-input shadow-xs transition-shadow outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:bg-input/30 dark:aria-invalid:ring-destructive/40 dark:data-[state=checked]:bg-primary", i),
		...a,
		children: /* @__PURE__ */ r(n.Indicator, {
			"data-slot": "checkbox-indicator",
			className: "grid place-content-center text-current transition-none",
			children: /* @__PURE__ */ r(t, { className: "size-3.5" })
		})
	});
}
export { i as Checkbox };

"use client";
import "react";
import { cva as e } from "class-variance-authority";
import { t } from "../../cn-T5aAJ5N8.js";
import { Toggle as n } from "radix-ui";
import { jsx as r } from "react/jsx-runtime";
// src/components/ui/toggle.tsx
var i = e("inline-flex items-center justify-center gap-2 rounded-none text-sm font-medium whitespace-nowrap transition-[color,box-shadow] outline-none hover:bg-muted hover:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
	variants: {
		variant: {
			default: "bg-transparent",
			outline: "border border-input bg-transparent shadow-xs hover:bg-accent hover:text-accent-foreground"
		},
		size: {
			default: "h-9 min-w-9 px-2",
			sm: "h-8 min-w-8 px-1.5",
			lg: "h-10 min-w-10 px-2.5"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function a({ className: e, variant: a, size: o, ...s }) {
	return /* @__PURE__ */ r(n.Root, {
		"data-slot": "toggle",
		className: t(i({
			variant: a,
			size: o,
			className: e
		})),
		...s
	});
}
export { a as Toggle, i as toggleVariants };

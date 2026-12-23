"use client";
import * as e from "react";
import { t } from "../../cn-T5aAJ5N8.js";
import { ToggleGroup as n } from "radix-ui";
import { toggleVariants as r } from "./toggle.js";
import { jsx as i } from "react/jsx-runtime";
// src/components/ui/toggle-group.tsx
var a = e.createContext({
	size: "default",
	variant: "default",
	spacing: 0
});
function o({ className: e, variant: r, size: o, spacing: s = 0, children: c, ...l }) {
	return /* @__PURE__ */ i(n.Root, {
		"data-slot": "toggle-group",
		"data-variant": r,
		"data-size": o,
		"data-spacing": s,
		style: { "--gap": s },
		className: t("group/toggle-group flex w-fit items-center gap-[--spacing(var(--gap))] rounded-none data-[spacing=default]:data-[variant=outline]:shadow-xs", e),
		...l,
		children: /* @__PURE__ */ i(a.Provider, {
			value: {
				variant: r,
				size: o,
				spacing: s
			},
			children: c
		})
	});
}
function s({ className: o, children: s, variant: c, size: l, ...u }) {
	let d = e.useContext(a);
	return /* @__PURE__ */ i(n.Item, {
		"data-slot": "toggle-group-item",
		"data-variant": d.variant || c,
		"data-size": d.size || l,
		"data-spacing": d.spacing,
		className: t(r({
			variant: d.variant || c,
			size: d.size || l
		}), "w-auto min-w-0 shrink-0 px-3 focus:z-10 focus-visible:z-10", "data-[spacing=0]:rounded-none data-[spacing=0]:shadow-none data-[spacing=0]:first:rounded-l-md data-[spacing=0]:last:rounded-r-md data-[spacing=0]:data-[variant=outline]:border-l-0 data-[spacing=0]:data-[variant=outline]:first:border-l", o),
		...u,
		children: s
	});
}
export { o as ToggleGroup, s as ToggleGroupItem };

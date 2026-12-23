"use client";
import * as e from "react";
import { format as t } from "date-fns";
import { Button as n } from "../ui/button.js";
import { Calendar as r } from "../ui/calendar.js";
import { Popover as i, PopoverContent as a, PopoverTrigger as o } from "../ui/popover.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
// src/components/molecules/date-range-picker.tsx
function l({ value: l, defaultValue: u, onChange: d, placeholder: f = "Select date range", disabled: p, className: m, numberOfMonths: h = 2 }) {
	let [g, _] = e.useState(u), v = l === void 0 ? g : l, y = v?.from ? `${t(v.from, "MMM d, yyyy")}${v.to ? ` – ${t(v.to, "MMM d, yyyy")}` : ""}` : f;
	return /* @__PURE__ */ c(i, { children: [/* @__PURE__ */ s(o, {
		asChild: !0,
		children: /* @__PURE__ */ s(n, {
			type: "button",
			variant: "outline",
			disabled: p,
			className: m,
			"aria-label": y,
			children: y
		})
	}), /* @__PURE__ */ s(a, {
		align: "start",
		className: "w-auto p-0",
		children: /* @__PURE__ */ s(r, {
			mode: "range",
			selected: v,
			onSelect: (e) => {
				l === void 0 && _(e), d?.(e);
			},
			numberOfMonths: h
		})
	})] });
}
export { l as DateRangePicker };

"use client";
import "react";
import { t as e } from "../../cn-T5aAJ5N8.js";
import { ChevronDownIcon as t } from "./icons.js";
import { Accordion as n } from "radix-ui";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/ui/accordion.tsx
function a({ ...e }) {
	return /* @__PURE__ */ r(n.Root, {
		"data-slot": "accordion",
		...e
	});
}
function o({ className: t, ...i }) {
	return /* @__PURE__ */ r(n.Item, {
		"data-slot": "accordion-item",
		className: e("border-b last:border-b-0", t),
		...i
	});
}
function s({ className: a, children: o, ...s }) {
	return /* @__PURE__ */ r(n.Header, {
		className: "flex",
		children: /* @__PURE__ */ i(n.Trigger, {
			"data-slot": "accordion-trigger",
			className: e("flex flex-1 items-start justify-between gap-4 rounded-none py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180", a),
			...s,
			children: [o, /* @__PURE__ */ r(t, { className: "pointer-events-none size-4 shrink-0 translate-y-0.5 text-muted-foreground transition-transform duration-200" })]
		})
	});
}
function c({ className: t, children: i, ...a }) {
	return /* @__PURE__ */ r(n.Content, {
		"data-slot": "accordion-content",
		className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
		...a,
		children: /* @__PURE__ */ r("div", {
			className: e("pt-0 pb-4", t),
			children: i
		})
	});
}
export { a as Accordion, c as AccordionContent, o as AccordionItem, s as AccordionTrigger };

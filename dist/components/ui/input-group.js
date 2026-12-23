"use client";
import "react";
import { cva as e } from "class-variance-authority";
import { t } from "../../cn-T5aAJ5N8.js";
import { Button as n } from "./button.js";
import { Input as r } from "./input.js";
import { Textarea as i } from "./textarea.js";
import { jsx as a } from "react/jsx-runtime";
// src/components/ui/input-group.tsx
function o({ className: e, ...n }) {
	return /* @__PURE__ */ a("div", {
		"data-slot": "input-group",
		role: "group",
		className: t("group/input-group relative flex w-full items-center rounded-none border border-input shadow-xs transition-[color,box-shadow] outline-none dark:bg-input/30", "h-9 min-w-0 has-[>textarea]:h-auto", "has-[>[data-align=inline-start]]:[&>input]:pl-2", "has-[>[data-align=inline-end]]:[&>input]:pr-2", "has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-start]]:[&>input]:pb-3", "has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:[&>input]:pt-3", "has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-[3px] has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50", "has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-destructive/20 dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40", e),
		...n
	});
}
var s = e("flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4", {
	variants: { align: {
		"inline-start": "order-first pl-3 has-[>button]:ml-[-0.45rem] has-[>kbd]:ml-[-0.35rem]",
		"inline-end": "order-last pr-3 has-[>button]:mr-[-0.45rem] has-[>kbd]:mr-[-0.35rem]",
		"block-start": "order-first w-full justify-start px-3 pt-3 group-has-[>input]/input-group:pt-2.5 [.border-b]:pb-3",
		"block-end": "order-last w-full justify-start px-3 pb-3 group-has-[>input]/input-group:pb-2.5 [.border-t]:pt-3"
	} },
	defaultVariants: { align: "inline-start" }
});
function c({ className: e, align: n = "inline-start", ...r }) {
	return /* @__PURE__ */ a("div", {
		role: "group",
		"data-slot": "input-group-addon",
		"data-align": n,
		className: t(s({ align: n }), e),
		onClick: (e) => {
			e.target.closest("button") || e.currentTarget.parentElement?.querySelector("input")?.focus();
		},
		...r
	});
}
var l = e("flex items-center gap-2 text-sm shadow-none", {
	variants: { size: {
		xs: "h-6 gap-1 rounded-[calc(var(--radius)-5px)] px-2 has-[>svg]:px-2 [&>svg:not([class*='size-'])]:size-3.5",
		sm: "h-8 gap-1.5 rounded-none px-2.5 has-[>svg]:px-2.5",
		"icon-xs": "size-6 rounded-[calc(var(--radius)-5px)] p-0 has-[>svg]:p-0",
		"icon-sm": "size-8 p-0 has-[>svg]:p-0"
	} },
	defaultVariants: { size: "xs" }
});
function u({ className: e, type: r = "button", variant: i = "ghost", size: o = "xs", ...s }) {
	return /* @__PURE__ */ a(n, {
		type: r,
		"data-size": o,
		variant: i,
		className: t(l({ size: o }), e),
		...s
	});
}
function d({ className: e, ...n }) {
	return /* @__PURE__ */ a("span", {
		className: t("flex items-center gap-2 text-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4", e),
		...n
	});
}
function f({ className: e, ...n }) {
	return /* @__PURE__ */ a(r, {
		"data-slot": "input-group-control",
		className: t("flex-1 rounded-none border-0 bg-transparent shadow-none focus-visible:ring-0 dark:bg-transparent", e),
		...n
	});
}
function p({ className: e, ...n }) {
	return /* @__PURE__ */ a(i, {
		"data-slot": "input-group-control",
		className: t("flex-1 resize-none rounded-none border-0 bg-transparent py-3 shadow-none focus-visible:ring-0 dark:bg-transparent", e),
		...n
	});
}
export { o as InputGroup, c as InputGroupAddon, u as InputGroupButton, f as InputGroupInput, d as InputGroupText, p as InputGroupTextarea };

"use client";
import "react";
import { Command as e } from "cmdk";
import { t } from "../../cn-T5aAJ5N8.js";
import { SearchIcon as n } from "./icons.js";
import { Dialog as r, DialogContent as i, DialogDescription as a, DialogHeader as o, DialogTitle as s } from "./dialog.js";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
// src/components/ui/command.tsx
function u({ className: n, ...r }) {
	return /* @__PURE__ */ c(e, {
		"data-slot": "command",
		className: t("flex h-full w-full flex-col overflow-hidden rounded-none bg-popover text-popover-foreground", n),
		...r
	});
}
function d({ title: e = "Command Palette", description: n = "Search for a command to run...", children: d, className: f, showCloseButton: p = !0, ...m }) {
	return /* @__PURE__ */ l(r, {
		...m,
		children: [/* @__PURE__ */ l(o, {
			className: "sr-only",
			children: [/* @__PURE__ */ c(s, { children: e }), /* @__PURE__ */ c(a, { children: n })]
		}), /* @__PURE__ */ c(i, {
			className: t("overflow-hidden p-0", f),
			showCloseButton: p,
			children: /* @__PURE__ */ c(u, {
				className: "**:data-[slot=command-input-wrapper]:h-12 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]]:px-2 [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5",
				children: d
			})
		})]
	});
}
function f({ className: r, ...i }) {
	return /* @__PURE__ */ l("div", {
		"data-slot": "command-input-wrapper",
		className: "flex h-9 items-center gap-2 border-b px-3",
		children: [/* @__PURE__ */ c(n, { className: "size-4 shrink-0 opacity-50" }), /* @__PURE__ */ c(e.Input, {
			"data-slot": "command-input",
			className: t("flex h-10 w-full rounded-none bg-transparent py-3 text-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50", r),
			...i
		})]
	});
}
function p({ className: n, ...r }) {
	return /* @__PURE__ */ c(e.List, {
		"data-slot": "command-list",
		className: t("max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto", n),
		...r
	});
}
function m({ ...t }) {
	return /* @__PURE__ */ c(e.Empty, {
		"data-slot": "command-empty",
		className: "py-6 text-center text-sm",
		...t
	});
}
function h({ className: n, ...r }) {
	return /* @__PURE__ */ c(e.Group, {
		"data-slot": "command-group",
		className: t("overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground", n),
		...r
	});
}
function g({ className: n, ...r }) {
	return /* @__PURE__ */ c(e.Separator, {
		"data-slot": "command-separator",
		className: t("-mx-1 h-px bg-border", n),
		...r
	});
}
function _({ className: n, ...r }) {
	return /* @__PURE__ */ c(e.Item, {
		"data-slot": "command-item",
		className: t("relative flex cursor-default items-center gap-2 rounded-none px-2 py-1.5 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground", n),
		...r
	});
}
function v({ className: e, ...n }) {
	return /* @__PURE__ */ c("span", {
		"data-slot": "command-shortcut",
		className: t("ml-auto text-xs tracking-widest text-muted-foreground", e),
		...n
	});
}
export { u as Command, d as CommandDialog, m as CommandEmpty, h as CommandGroup, f as CommandInput, _ as CommandItem, p as CommandList, g as CommandSeparator, v as CommandShortcut };

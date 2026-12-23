"use client";
import "react";
import { t as e } from "../../cn-T5aAJ5N8.js";
import { CheckIcon as t, ChevronRight as n, CircleIcon as r } from "./icons.js";
import { Menubar as i } from "radix-ui";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/ui/menubar.tsx
function s({ className: t, ...n }) {
	return /* @__PURE__ */ a(i.Root, {
		"data-slot": "menubar",
		className: e("flex h-9 items-center gap-1 rounded-none border bg-background p-1 shadow-xs", t),
		...n
	});
}
function c({ ...e }) {
	return /* @__PURE__ */ a(i.Menu, {
		"data-slot": "menubar-menu",
		...e
	});
}
function l({ ...e }) {
	return /* @__PURE__ */ a(i.Group, {
		"data-slot": "menubar-group",
		...e
	});
}
function u({ ...e }) {
	return /* @__PURE__ */ a(i.Portal, {
		"data-slot": "menubar-portal",
		...e
	});
}
function d({ ...e }) {
	return /* @__PURE__ */ a(i.RadioGroup, {
		"data-slot": "menubar-radio-group",
		...e
	});
}
function f({ className: t, ...n }) {
	return /* @__PURE__ */ a(i.Trigger, {
		"data-slot": "menubar-trigger",
		className: e("flex items-center rounded-none px-2 py-1 text-sm font-medium outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground", t),
		...n
	});
}
function p({ className: t, align: n = "start", alignOffset: r = -4, sideOffset: o = 8, ...s }) {
	return /* @__PURE__ */ a(u, { children: /* @__PURE__ */ a(i.Content, {
		"data-slot": "menubar-content",
		align: n,
		alignOffset: r,
		sideOffset: o,
		className: e("z-50 min-w-[12rem] origin-(--radix-menubar-content-transform-origin) overflow-hidden rounded-none border bg-popover p-1 text-popover-foreground shadow-md data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95", t),
		...s
	}) });
}
function m({ className: t, inset: n, variant: r = "default", ...o }) {
	return /* @__PURE__ */ a(i.Item, {
		"data-slot": "menubar-item",
		"data-inset": n,
		"data-variant": r,
		className: e("relative flex cursor-default items-center gap-2 rounded-none px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground data-[variant=destructive]:*:[svg]:text-destructive!", t),
		...o
	});
}
function h({ className: n, children: r, checked: s, ...c }) {
	return /* @__PURE__ */ o(i.CheckboxItem, {
		"data-slot": "menubar-checkbox-item",
		className: e("relative flex cursor-default items-center gap-2 rounded-none py-1.5 pr-2 pl-8 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", n),
		checked: s,
		...c,
		children: [/* @__PURE__ */ a("span", {
			className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
			children: /* @__PURE__ */ a(i.ItemIndicator, { children: /* @__PURE__ */ a(t, { className: "size-4" }) })
		}), r]
	});
}
function g({ className: t, children: n, ...s }) {
	return /* @__PURE__ */ o(i.RadioItem, {
		"data-slot": "menubar-radio-item",
		className: e("relative flex cursor-default items-center gap-2 rounded-none py-1.5 pr-2 pl-8 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", t),
		...s,
		children: [/* @__PURE__ */ a("span", {
			className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
			children: /* @__PURE__ */ a(i.ItemIndicator, { children: /* @__PURE__ */ a(r, { className: "size-2 fill-current" }) })
		}), n]
	});
}
function _({ className: t, inset: n, ...r }) {
	return /* @__PURE__ */ a(i.Label, {
		"data-slot": "menubar-label",
		"data-inset": n,
		className: e("px-2 py-1.5 text-sm font-medium data-[inset]:pl-8", t),
		...r
	});
}
function v({ className: t, ...n }) {
	return /* @__PURE__ */ a(i.Separator, {
		"data-slot": "menubar-separator",
		className: e("-mx-1 my-1 h-px bg-border", t),
		...n
	});
}
function y({ className: t, ...n }) {
	return /* @__PURE__ */ a("span", {
		"data-slot": "menubar-shortcut",
		className: e("ml-auto text-xs tracking-widest text-muted-foreground", t),
		...n
	});
}
function b({ ...e }) {
	return /* @__PURE__ */ a(i.Sub, {
		"data-slot": "menubar-sub",
		...e
	});
}
function x({ className: t, inset: r, children: s, ...c }) {
	return /* @__PURE__ */ o(i.SubTrigger, {
		"data-slot": "menubar-sub-trigger",
		"data-inset": r,
		className: e("flex cursor-default items-center rounded-none px-2 py-1.5 text-sm outline-none select-none focus:bg-accent focus:text-accent-foreground data-[inset]:pl-8 data-[state=open]:bg-accent data-[state=open]:text-accent-foreground", t),
		...c,
		children: [s, /* @__PURE__ */ a(n, { className: "ml-auto h-4 w-4" })]
	});
}
function S({ className: t, ...n }) {
	return /* @__PURE__ */ a(i.SubContent, {
		"data-slot": "menubar-sub-content",
		className: e("z-50 min-w-[8rem] origin-(--radix-menubar-content-transform-origin) overflow-hidden rounded-none border bg-popover p-1 text-popover-foreground shadow-lg data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95", t),
		...n
	});
}
export { s as Menubar, h as MenubarCheckboxItem, p as MenubarContent, l as MenubarGroup, m as MenubarItem, _ as MenubarLabel, c as MenubarMenu, u as MenubarPortal, d as MenubarRadioGroup, g as MenubarRadioItem, v as MenubarSeparator, y as MenubarShortcut, b as MenubarSub, S as MenubarSubContent, x as MenubarSubTrigger, f as MenubarTrigger };

"use client";
import "react";
import { t as e } from "../../cn-T5aAJ5N8.js";
import { AlertDialog as t } from "radix-ui";
import { Button as n } from "./button.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/ui/alert-dialog.tsx
function a({ ...e }) {
	return /* @__PURE__ */ r(t.Root, {
		"data-slot": "alert-dialog",
		...e
	});
}
function o({ ...e }) {
	return /* @__PURE__ */ r(t.Trigger, {
		"data-slot": "alert-dialog-trigger",
		...e
	});
}
function s({ ...e }) {
	return /* @__PURE__ */ r(t.Portal, {
		"data-slot": "alert-dialog-portal",
		...e
	});
}
function c({ className: n, ...i }) {
	return /* @__PURE__ */ r(t.Overlay, {
		"data-slot": "alert-dialog-overlay",
		className: e("fixed inset-0 z-50 bg-background/80 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0", n),
		...i
	});
}
function l({ className: n, size: a = "default", ...o }) {
	return /* @__PURE__ */ i(s, { children: [/* @__PURE__ */ r(c, {}), /* @__PURE__ */ r(t.Content, {
		"data-slot": "alert-dialog-content",
		"data-size": a,
		className: e("group/alert-dialog-content fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-none border bg-background p-6 shadow-lg duration-200 data-[size=sm]:max-w-xs data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[size=default]:sm:max-w-lg", n),
		...o
	})] });
}
function u({ className: t, ...n }) {
	return /* @__PURE__ */ r("div", {
		"data-slot": "alert-dialog-header",
		className: e("grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-6 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]", t),
		...n
	});
}
function d({ className: t, ...n }) {
	return /* @__PURE__ */ r("div", {
		"data-slot": "alert-dialog-footer",
		className: e("flex flex-col-reverse gap-2 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end", t),
		...n
	});
}
function f({ className: n, ...i }) {
	return /* @__PURE__ */ r(t.Title, {
		"data-slot": "alert-dialog-title",
		className: e("text-lg font-semibold sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2", n),
		...i
	});
}
function p({ className: n, ...i }) {
	return /* @__PURE__ */ r(t.Description, {
		"data-slot": "alert-dialog-description",
		className: e("text-sm text-muted-foreground", n),
		...i
	});
}
function m({ className: t, ...n }) {
	return /* @__PURE__ */ r("div", {
		"data-slot": "alert-dialog-media",
		className: e("mb-2 inline-flex size-16 items-center justify-center rounded-none bg-muted sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-8", t),
		...n
	});
}
function h({ className: i, variant: a = "default", size: o = "default", ...s }) {
	return /* @__PURE__ */ r(n, {
		variant: a,
		size: o,
		asChild: !0,
		children: /* @__PURE__ */ r(t.Action, {
			"data-slot": "alert-dialog-action",
			className: e(i),
			...s
		})
	});
}
function g({ className: i, variant: a = "outline", size: o = "default", ...s }) {
	return /* @__PURE__ */ r(n, {
		variant: a,
		size: o,
		asChild: !0,
		children: /* @__PURE__ */ r(t.Cancel, {
			"data-slot": "alert-dialog-cancel",
			className: e(i),
			...s
		})
	});
}
export { a as AlertDialog, h as AlertDialogAction, g as AlertDialogCancel, l as AlertDialogContent, p as AlertDialogDescription, d as AlertDialogFooter, u as AlertDialogHeader, m as AlertDialogMedia, c as AlertDialogOverlay, s as AlertDialogPortal, f as AlertDialogTitle, o as AlertDialogTrigger };

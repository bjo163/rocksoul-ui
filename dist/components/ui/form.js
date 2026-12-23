"use client";
import * as e from "react";
import { t } from "../../cn-T5aAJ5N8.js";
import { Slot as n } from "radix-ui";
import { Controller as r, FormProvider as i, useFormContext as a, useFormState as o } from "react-hook-form";
import { Label as s } from "./label.js";
import { jsx as c } from "react/jsx-runtime";
// src/components/ui/form.tsx
var l = i, u = e.createContext(null), d = ({ ...e }) => /* @__PURE__ */ c(u.Provider, {
	value: { name: e.name },
	children: /* @__PURE__ */ c(r, { ...e })
}), f = () => {
	let t = e.useContext(u), n = e.useContext(p);
	if (!t) throw Error("useFormField should be used within <FormField>");
	if (!n) throw Error("useFormField should be used within <FormItem>");
	let r = a();
	if (!r) throw Error("useFormField should be used within <Form>");
	let { getFieldState: i } = r, s = o({ name: t.name }), c = i(t.name, s), { id: l } = n;
	return {
		id: l,
		name: t.name,
		formItemId: `${l}-form-item`,
		formDescriptionId: `${l}-form-item-description`,
		formMessageId: `${l}-form-item-message`,
		...c
	};
}, p = e.createContext(null);
function m({ className: n, ...r }) {
	let i = e.useId();
	return /* @__PURE__ */ c(p.Provider, {
		value: { id: i },
		children: /* @__PURE__ */ c("div", {
			"data-slot": "form-item",
			className: t("grid gap-2", n),
			...r
		})
	});
}
function h({ className: e, ...n }) {
	let { error: r, formItemId: i } = f();
	return /* @__PURE__ */ c(s, {
		"data-slot": "form-label",
		"data-error": !!r,
		className: t("data-[error=true]:text-destructive", e),
		htmlFor: i,
		...n
	});
}
function g({ ...e }) {
	let { error: t, formItemId: r, formDescriptionId: i, formMessageId: a } = f();
	return /* @__PURE__ */ c(n.Root, {
		"data-slot": "form-control",
		id: r,
		"aria-describedby": t ? `${i} ${a}` : `${i}`,
		"aria-invalid": !!t,
		...e
	});
}
function _({ className: e, ...n }) {
	let { formDescriptionId: r } = f();
	return /* @__PURE__ */ c("p", {
		"data-slot": "form-description",
		id: r,
		className: t("text-sm text-muted-foreground", e),
		...n
	});
}
function v({ className: e, ...n }) {
	let { error: r, formMessageId: i } = f(), a = r ? String(r?.message ?? "") : n.children;
	return a ? /* @__PURE__ */ c("p", {
		"data-slot": "form-message",
		id: i,
		className: t("text-sm text-destructive", e),
		...n,
		children: a
	}) : null;
}
export { l as Form, g as FormControl, _ as FormDescription, d as FormField, m as FormItem, h as FormLabel, v as FormMessage, f as useFormField };

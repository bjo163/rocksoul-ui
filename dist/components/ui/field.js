"use client";
import { useMemo as e } from "react";
import { cva as t } from "class-variance-authority";
import { t as n } from "../../cn-T5aAJ5N8.js";
import { Label as r } from "./label.js";
import { Separator as i } from "./separator.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/ui/field.tsx
function s({ className: e, ...t }) {
	return /* @__PURE__ */ a("fieldset", {
		"data-slot": "field-set",
		className: n("flex flex-col gap-6", "has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3", e),
		...t
	});
}
function c({ className: e, variant: t = "legend", ...r }) {
	return /* @__PURE__ */ a("legend", {
		"data-slot": "field-legend",
		"data-variant": t,
		className: n("mb-3 font-medium", "data-[variant=legend]:text-base", "data-[variant=label]:text-sm", e),
		...r
	});
}
function l({ className: e, ...t }) {
	return /* @__PURE__ */ a("div", {
		"data-slot": "field-group",
		className: n("group/field-group @container/field-group flex w-full flex-col gap-7 data-[slot=checkbox-group]:gap-3 [&>[data-slot=field-group]]:gap-4", e),
		...t
	});
}
var u = t("group/field flex w-full gap-3 data-[invalid=true]:text-destructive", {
	variants: { orientation: {
		vertical: ["flex-col [&>*]:w-full [&>.sr-only]:w-auto"],
		horizontal: [
			"flex-row items-center",
			"[&>[data-slot=field-label]]:flex-auto",
			"has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px"
		],
		responsive: [
			"flex-col @md/field-group:flex-row @md/field-group:items-center [&>*]:w-full @md/field-group:[&>*]:w-auto [&>.sr-only]:w-auto",
			"@md/field-group:[&>[data-slot=field-label]]:flex-auto",
			"@md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px"
		]
	} },
	defaultVariants: { orientation: "vertical" }
});
function d({ className: e, orientation: t = "vertical", ...r }) {
	return /* @__PURE__ */ a("div", {
		role: "group",
		"data-slot": "field",
		"data-orientation": t,
		className: n(u({ orientation: t }), e),
		...r
	});
}
function f({ className: e, ...t }) {
	return /* @__PURE__ */ a("div", {
		"data-slot": "field-content",
		className: n("group/field-content flex flex-1 flex-col gap-1.5 leading-snug", e),
		...t
	});
}
function p({ className: e, ...t }) {
	return /* @__PURE__ */ a(r, {
		"data-slot": "field-label",
		className: n("group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50", "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-none has-[>[data-slot=field]]:border [&>*]:data-[slot=field]:p-4", "has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5 dark:has-data-[state=checked]:bg-primary/10", e),
		...t
	});
}
function m({ className: e, ...t }) {
	return /* @__PURE__ */ a("div", {
		"data-slot": "field-label",
		className: n("flex w-fit items-center gap-2 text-sm leading-snug font-medium group-data-[disabled=true]/field:opacity-50", e),
		...t
	});
}
function h({ className: e, ...t }) {
	return /* @__PURE__ */ a("p", {
		"data-slot": "field-description",
		className: n("text-sm leading-normal font-normal text-muted-foreground group-has-[[data-orientation=horizontal]]/field:text-balance", "last:mt-0 nth-last-2:-mt-1 [[data-variant=legend]+&]:-mt-1.5", "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary", e),
		...t
	});
}
function g({ children: e, className: t, ...r }) {
	return /* @__PURE__ */ o("div", {
		"data-slot": "field-separator",
		"data-content": !!e,
		className: n("relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2", t),
		...r,
		children: [/* @__PURE__ */ a(i, { className: "absolute inset-0 top-1/2" }), e && /* @__PURE__ */ a("span", {
			className: "relative mx-auto block w-fit bg-background px-2 text-muted-foreground",
			"data-slot": "field-separator-content",
			children: e
		})]
	});
}
function _({ className: t, children: r, errors: i, ...o }) {
	let s = e(() => {
		if (r) return r;
		if (!i?.length) return null;
		let e = [...new Map(i.map((e) => [e?.message, e])).values()];
		return e?.length == 1 ? e[0]?.message : /* @__PURE__ */ a("ul", {
			className: "ml-4 flex list-disc flex-col gap-1",
			children: e.map((e, t) => e?.message && /* @__PURE__ */ a("li", { children: e.message }, t))
		});
	}, [r, i]);
	return s ? /* @__PURE__ */ a("div", {
		role: "alert",
		"data-slot": "field-error",
		className: n("text-sm font-normal text-destructive", t),
		...o,
		children: s
	}) : null;
}
export { d as Field, f as FieldContent, h as FieldDescription, _ as FieldError, l as FieldGroup, p as FieldLabel, c as FieldLegend, g as FieldSeparator, s as FieldSet, m as FieldTitle };

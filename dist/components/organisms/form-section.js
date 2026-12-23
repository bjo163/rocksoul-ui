import "react";
import { FieldGroup as e, FieldLegend as t, FieldSet as n } from "../ui/field.js";
import { t as r } from "../../cn-T5aAJ5N8.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/organisms/form-section.tsx
function o({ title: o, description: s, legendVariant: c = "legend", className: l, children: u, ...d }) {
	return /* @__PURE__ */ a(n, {
		"data-slot": "form-section",
		className: r("gap-4", l),
		...d,
		children: [
			o ? /* @__PURE__ */ i(t, {
				variant: c,
				children: o
			}) : null,
			s ? /* @__PURE__ */ i("p", {
				className: "-mt-2 text-sm text-muted-foreground",
				children: s
			}) : null,
			/* @__PURE__ */ i(e, { children: u })
		]
	});
}
export { o as FormSection };

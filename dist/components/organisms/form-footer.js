import "react";
import { FormActions as e } from "../molecules/form-actions.js";
import { Separator as t } from "../ui/separator.js";
import { t as n } from "../../cn-T5aAJ5N8.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/organisms/form-footer.tsx
function a({ bordered: a = !0, className: o, ...s }) {
	return /* @__PURE__ */ i("footer", {
		"data-slot": "form-footer",
		className: n(a && "border-t pt-4", o),
		children: [a ? /* @__PURE__ */ r(t, { className: "sr-only" }) : null, /* @__PURE__ */ r(e, { ...s })]
	});
}
export { a as FormFooter };

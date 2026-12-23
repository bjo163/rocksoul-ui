import * as e from "react";
import { Input as t } from "../ui/input.js";
import { jsx as n } from "react/jsx-runtime";
// src/components/molecules/date-input.tsx
var r = e.forwardRef(({ className: e, min: r, max: i, ...a }, o) => /* @__PURE__ */ n(t, {
	ref: o,
	type: "date",
	min: r,
	max: i,
	className: e,
	...a
}));
r.displayName = "DateInput";
export { r as DateInput };

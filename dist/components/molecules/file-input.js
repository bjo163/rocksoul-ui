import * as e from "react";
import { Input as t } from "../ui/input.js";
import { jsx as n } from "react/jsx-runtime";
// src/components/molecules/file-input.tsx
var r = e.forwardRef(({ className: e, accept: r, multiple: i, ...a }, o) => /* @__PURE__ */ n(t, {
	ref: o,
	type: "file",
	accept: r,
	multiple: i,
	className: e,
	...a
}));
r.displayName = "FileInput";
export { r as FileInput };

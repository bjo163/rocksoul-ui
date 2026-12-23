import { t as e } from "../../cn-T5aAJ5N8.js";
import { Loader2Icon as t } from "./icons.js";
import { jsx as n } from "react/jsx-runtime";
// src/components/ui/spinner.tsx
function r({ className: r, ...i }) {
	return /* @__PURE__ */ n(t, {
		role: "status",
		"aria-label": "Loading",
		className: e("size-4 animate-spin", r),
		...i
	});
}
export { r as Spinner };

import "react";
import { cva as e } from "class-variance-authority";
import { t } from "../../cn-T5aAJ5N8.js";
import { jsx as n } from "react/jsx-runtime";
// src/components/ui/alert.tsx
var r = e("relative grid w-full grid-cols-[0_1fr] items-start gap-y-0.5 rounded-none border px-4 py-3 text-sm has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-[>svg]:gap-x-3 [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current", {
	variants: { variant: {
		default: "bg-card text-card-foreground",
		destructive: "bg-card text-destructive *:data-[slot=alert-description]:text-destructive/90 [&>svg]:text-current"
	} },
	defaultVariants: { variant: "default" }
});
function i({ className: e, variant: i, ...a }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "alert",
		role: "alert",
		className: t(r({ variant: i }), e),
		...a
	});
}
function a({ className: e, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "alert-title",
		className: t("col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight", e),
		...r
	});
}
function o({ className: e, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "alert-description",
		className: t("col-start-2 grid justify-items-start gap-1 text-sm text-muted-foreground [&_p]:leading-relaxed", e),
		...r
	});
}
export { i as Alert, o as AlertDescription, a as AlertTitle };

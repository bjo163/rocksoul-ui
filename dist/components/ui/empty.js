import { cva as e } from "class-variance-authority";
import { t } from "../../cn-T5aAJ5N8.js";
import { jsx as n } from "react/jsx-runtime";
// src/components/ui/empty.tsx
function r({ className: e, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "empty",
		className: t("flex min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-none border-dashed p-6 text-center text-balance md:p-12", e),
		...r
	});
}
function i({ className: e, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "empty-header",
		className: t("flex max-w-sm flex-col items-center gap-2 text-center", e),
		...r
	});
}
var a = e("mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0", {
	variants: { variant: {
		default: "bg-transparent",
		icon: "flex size-10 shrink-0 items-center justify-center rounded-none bg-muted text-foreground [&_svg:not([class*='size-'])]:size-6"
	} },
	defaultVariants: { variant: "default" }
});
function o({ className: e, variant: r = "default", ...i }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "empty-icon",
		"data-variant": r,
		className: t(a({
			variant: r,
			className: e
		})),
		...i
	});
}
function s({ className: e, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "empty-title",
		className: t("text-lg font-medium tracking-tight", e),
		...r
	});
}
function c({ className: e, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "empty-description",
		className: t("text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary", e),
		...r
	});
}
function l({ className: e, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "empty-content",
		className: t("flex w-full max-w-sm min-w-0 flex-col items-center gap-4 text-sm text-balance", e),
		...r
	});
}
export { r as Empty, l as EmptyContent, c as EmptyDescription, i as EmptyHeader, o as EmptyMedia, s as EmptyTitle };

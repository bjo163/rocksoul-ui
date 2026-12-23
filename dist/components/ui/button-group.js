import { cva as e } from "class-variance-authority";
import { t } from "../../cn-T5aAJ5N8.js";
import { Slot as n } from "radix-ui";
import { Separator as r } from "./separator.js";
import { jsx as i } from "react/jsx-runtime";
// src/components/ui/button-group.tsx
var a = e("flex w-fit items-stretch has-[>[data-slot=button-group]]:gap-2 [&>*]:focus-visible:relative [&>*]:focus-visible:z-10 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-md [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1", {
	variants: { orientation: {
		horizontal: "[&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none",
		vertical: "flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none"
	} },
	defaultVariants: { orientation: "horizontal" }
});
function o({ className: e, orientation: n, ...r }) {
	return /* @__PURE__ */ i("div", {
		role: "group",
		"data-slot": "button-group",
		"data-orientation": n,
		className: t(a({ orientation: n }), e),
		...r
	});
}
function s({ className: e, asChild: r = !1, ...a }) {
	let o = r ? n.Root : "div";
	return /* @__PURE__ */ i(o, {
		className: t("flex items-center gap-2 rounded-none border bg-muted px-4 text-sm font-medium shadow-xs [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4", e),
		...a
	});
}
function c({ className: e, orientation: n = "vertical", ...a }) {
	return /* @__PURE__ */ i(r, {
		"data-slot": "button-group-separator",
		orientation: n,
		className: t("relative m-0! self-stretch bg-input data-[orientation=vertical]:h-auto", e),
		...a
	});
}
export { o as ButtonGroup, c as ButtonGroupSeparator, s as ButtonGroupText, a as buttonGroupVariants };

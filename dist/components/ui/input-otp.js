"use client";
import * as e from "react";
import { t } from "../../cn-T5aAJ5N8.js";
import { OTPInput as n, OTPInputContext as r } from "input-otp";
import { MinusIcon as i } from "./icons.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/ui/input-otp.tsx
function s({ className: e, containerClassName: r, ...i }) {
	return /* @__PURE__ */ a(n, {
		"data-slot": "input-otp",
		containerClassName: t("flex items-center gap-2 has-disabled:opacity-50", r),
		className: t("disabled:cursor-not-allowed", e),
		...i
	});
}
function c({ className: e, ...n }) {
	return /* @__PURE__ */ a("div", {
		"data-slot": "input-otp-group",
		className: t("flex items-center", e),
		...n
	});
}
function l({ index: n, className: i, ...s }) {
	let { char: c, hasFakeCaret: l, isActive: u } = e.useContext(r)?.slots[n] ?? {};
	return /* @__PURE__ */ o("div", {
		"data-slot": "input-otp-slot",
		"data-active": u,
		className: t("relative flex h-9 w-9 items-center justify-center border-y border-r border-input text-sm shadow-xs transition-all outline-none first:rounded-l-md first:border-l last:rounded-r-md aria-invalid:border-destructive data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-[3px] data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:border-destructive data-[active=true]:aria-invalid:ring-destructive/20 dark:bg-input/30 dark:data-[active=true]:aria-invalid:ring-destructive/40", i),
		...s,
		children: [c, l && /* @__PURE__ */ a("div", {
			className: "pointer-events-none absolute inset-0 flex items-center justify-center",
			children: /* @__PURE__ */ a("div", { className: "h-4 w-px animate-caret-blink bg-foreground duration-1000" })
		})]
	});
}
function u({ ...e }) {
	return /* @__PURE__ */ a("div", {
		"data-slot": "input-otp-separator",
		role: "separator",
		...e,
		children: /* @__PURE__ */ a(i, {})
	});
}
export { s as InputOTP, c as InputOTPGroup, u as InputOTPSeparator, l as InputOTPSlot };

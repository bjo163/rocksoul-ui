"use client";
import "react";
import { MessageScroller as e, useMessageScroller as t, useMessageScrollerScrollable as n, useMessageScrollerVisibility as r } from "@shadcn/react/message-scroller";
import { t as i } from "../../cn-T5aAJ5N8.js";
import { ArrowDownIcon as a } from "./icons.js";
import { Button as o } from "./button.js";
import { Fragment as s, jsx as c, jsxs as l } from "react/jsx-runtime";
// src/components/ui/message-scroller.tsx
function u(t) {
	return /* @__PURE__ */ c(e.Provider, { ...t });
}
function d({ className: t, ...n }) {
	return /* @__PURE__ */ c(e.Root, {
		"data-slot": "message-scroller",
		className: i("group/message-scroller relative flex size-full min-h-0 flex-col overflow-hidden", t),
		...n
	});
}
function f({ className: t, ...n }) {
	return /* @__PURE__ */ c(e.Viewport, {
		"data-slot": "message-scroller-viewport",
		className: i("size-full min-h-0 min-w-0 scroll-fade-b scrollbar-thin scrollbar-gutter-stable overflow-y-auto overscroll-contain contain-content data-autoscrolling:scrollbar-none data-pending-scroll:invisible", t),
		...n
	});
}
function p({ className: t, ...n }) {
	return /* @__PURE__ */ c(e.Content, {
		"data-slot": "message-scroller-content",
		className: i("flex h-max min-h-full flex-col gap-8", t),
		...n
	});
}
function m({ className: t, scrollAnchor: n = !1, ...r }) {
	return /* @__PURE__ */ c(e.Item, {
		"data-slot": "message-scroller-item",
		scrollAnchor: n,
		className: i("min-w-0 shrink-0 [contain-intrinsic-size:auto_10rem] [content-visibility:auto]", t),
		...r
	});
}
function h({ direction: t = "end", className: n, children: r, render: u, variant: d = "secondary", size: f = "icon-sm", ...p }) {
	return /* @__PURE__ */ c(e.Button, {
		"data-slot": "message-scroller-button",
		"data-direction": t,
		"data-variant": d,
		"data-size": f,
		direction: t,
		className: i("absolute inset-s-1/2 -translate-x-1/2 border-border bg-background text-foreground transition-[translate,scale,opacity] duration-200 hover:bg-muted hover:text-foreground data-[active=false]:pointer-events-none data-[active=false]:scale-95 data-[active=false]:opacity-0 data-[active=false]:duration-400 data-[active=false]:ease-[cubic-bezier(0.7,0,0.84,0)] data-[active=true]:translate-y-0 data-[active=true]:scale-100 data-[active=true]:opacity-100 data-[active=true]:ease-[cubic-bezier(0.23,1,0.32,1)] data-[direction=end]:bottom-4 data-[direction=end]:data-[active=false]:translate-y-full data-[direction=start]:top-4 data-[direction=start]:data-[active=false]:-translate-y-full rtl:translate-x-1/2 data-[direction=start]:[&_svg]:rotate-180", n),
		render: u ?? /* @__PURE__ */ c(o, {
			variant: d,
			size: f
		}),
		...p,
		children: r ?? /* @__PURE__ */ l(s, { children: [/* @__PURE__ */ c(a, {}), /* @__PURE__ */ c("span", {
			className: "sr-only",
			children: t === "end" ? "Scroll to end" : "Scroll to start"
		})] })
	});
}
export { d as MessageScroller, h as MessageScrollerButton, p as MessageScrollerContent, m as MessageScrollerItem, u as MessageScrollerProvider, f as MessageScrollerViewport, t as useMessageScroller, n as useMessageScrollerScrollable, r as useMessageScrollerVisibility };

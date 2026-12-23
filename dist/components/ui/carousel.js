"use client";
import * as e from "react";
import { t } from "../../cn-T5aAJ5N8.js";
import n from "embla-carousel-react";
import { ArrowLeft as r, ArrowRight as i } from "./icons.js";
import { Button as a } from "./button.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
// src/components/ui/carousel.tsx
var c = e.createContext(null);
function l() {
	let t = e.useContext(c);
	if (!t) throw Error("useCarousel must be used within a <Carousel />");
	return t;
}
function u({ orientation: r = "horizontal", opts: i, setApi: a, plugins: s, className: l, children: u, ...d }) {
	let [f, p] = n({
		...i,
		axis: r === "horizontal" ? "x" : "y"
	}, s), [m, h] = e.useState(!1), [g, _] = e.useState(!1), v = e.useCallback((e) => {
		e && (h(e.canScrollPrev()), _(e.canScrollNext()));
	}, []), y = e.useCallback(() => {
		p?.scrollPrev();
	}, [p]), b = e.useCallback(() => {
		p?.scrollNext();
	}, [p]), x = e.useCallback((e) => {
		e.key === "ArrowLeft" ? (e.preventDefault(), y()) : e.key === "ArrowRight" && (e.preventDefault(), b());
	}, [y, b]);
	return e.useEffect(() => {
		p && a && a(p);
	}, [p, a]), e.useEffect(() => {
		if (p) return v(p), p.on("reInit", v), p.on("select", v), () => {
			p?.off("select", v);
		};
	}, [p, v]), /* @__PURE__ */ o(c.Provider, {
		value: {
			carouselRef: f,
			api: p,
			opts: i,
			orientation: r || (i?.axis === "y" ? "vertical" : "horizontal"),
			scrollPrev: y,
			scrollNext: b,
			canScrollPrev: m,
			canScrollNext: g
		},
		children: /* @__PURE__ */ o("div", {
			onKeyDownCapture: x,
			className: t("relative", l),
			role: "region",
			"aria-roledescription": "carousel",
			"data-slot": "carousel",
			...d,
			children: u
		})
	});
}
function d({ className: e, ...n }) {
	let { carouselRef: r, orientation: i } = l();
	return /* @__PURE__ */ o("div", {
		ref: r,
		className: "overflow-hidden",
		"data-slot": "carousel-content",
		children: /* @__PURE__ */ o("div", {
			className: t("flex", i === "horizontal" ? "-ml-4" : "-mt-4 flex-col", e),
			...n
		})
	});
}
function f({ className: e, ...n }) {
	let { orientation: r } = l();
	return /* @__PURE__ */ o("div", {
		role: "group",
		"aria-roledescription": "slide",
		"data-slot": "carousel-item",
		className: t("min-w-0 shrink-0 grow-0 basis-full", r === "horizontal" ? "pl-4" : "pt-4", e),
		...n
	});
}
function p({ className: e, variant: n = "outline", size: i = "icon", ...c }) {
	let { orientation: u, scrollPrev: d, canScrollPrev: f } = l();
	return /* @__PURE__ */ s(a, {
		"data-slot": "carousel-previous",
		variant: n,
		size: i,
		className: t("absolute size-8 rounded-full", u === "horizontal" ? "top-1/2 -left-12 -translate-y-1/2" : "-top-12 left-1/2 -translate-x-1/2 rotate-90", e),
		disabled: !f,
		onClick: d,
		...c,
		children: [/* @__PURE__ */ o(r, {}), /* @__PURE__ */ o("span", {
			className: "sr-only",
			children: "Previous slide"
		})]
	});
}
function m({ className: e, variant: n = "outline", size: r = "icon", ...c }) {
	let { orientation: u, scrollNext: d, canScrollNext: f } = l();
	return /* @__PURE__ */ s(a, {
		"data-slot": "carousel-next",
		variant: n,
		size: r,
		className: t("absolute size-8 rounded-full", u === "horizontal" ? "top-1/2 -right-12 -translate-y-1/2" : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90", e),
		disabled: !f,
		onClick: d,
		...c,
		children: [/* @__PURE__ */ o(i, {}), /* @__PURE__ */ o("span", {
			className: "sr-only",
			children: "Next slide"
		})]
	});
}
export { u as Carousel, d as CarouselContent, f as CarouselItem, m as CarouselNext, p as CarouselPrevious };

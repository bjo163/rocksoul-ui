import * as e from "react";
import { cva as t } from "class-variance-authority";
import { t as n } from "./cn-T5aAJ5N8.js";
import { PanelLeftIcon as r } from "./components/ui/icons.js";
import { Slot as i } from "radix-ui";
import { Button as a } from "./components/ui/button.js";
import { Input as o } from "./components/ui/input.js";
import { Separator as s } from "./components/ui/separator.js";
import { Sheet as c, SheetContent as l, SheetDescription as u, SheetHeader as d, SheetTitle as f } from "./components/ui/sheet.js";
import { Skeleton as p } from "./components/ui/skeleton.js";
import { Tooltip as m, TooltipContent as h, TooltipProvider as g, TooltipTrigger as _ } from "./components/ui/tooltip.js";
import { jsx as v, jsxs as y } from "react/jsx-runtime";
// src/hooks/use-mobile.ts
var b = 768;
function x() {
	let [t, n] = e.useState(void 0);
	return e.useEffect(() => {
		let e = window.matchMedia("(max-width: 767px)"), t = () => {
			n(window.innerWidth < b);
		};
		return e.addEventListener("change", t), n(window.innerWidth < b), () => e.removeEventListener("change", t);
	}, []), !!t;
}
// src/components/ui/sidebar.tsx
var S = "sidebar_state", C = 604800, w = "16rem", T = "18rem", E = "3rem", D = "b", O = e.createContext(null);
function k() {
	let t = e.useContext(O);
	if (!t) throw Error("useSidebar must be used within a SidebarProvider.");
	return t;
}
function A({ defaultOpen: t = !0, open: r, onOpenChange: i, className: a, style: o, children: s, ...c }) {
	let l = x(), [u, d] = e.useState(!1), [f, p] = e.useState(t), m = r ?? f, h = e.useCallback((e) => {
		let t = typeof e == "function" ? e(m) : e;
		i ? i(t) : p(t), document.cookie = `${S}=${t}; path=/; max-age=${C}`;
	}, [i, m]), _ = e.useCallback(() => l ? d((e) => !e) : h((e) => !e), [
		l,
		h,
		d
	]);
	e.useEffect(() => {
		let e = (e) => {
			e.key === D && (e.metaKey || e.ctrlKey) && (e.preventDefault(), _());
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [_]);
	let y = m ? "expanded" : "collapsed", b = e.useMemo(() => ({
		state: y,
		open: m,
		setOpen: h,
		isMobile: l,
		openMobile: u,
		setOpenMobile: d,
		toggleSidebar: _
	}), [
		y,
		m,
		h,
		l,
		u,
		d,
		_
	]);
	return /* @__PURE__ */ v(O.Provider, {
		value: b,
		children: /* @__PURE__ */ v(g, {
			delayDuration: 0,
			children: /* @__PURE__ */ v("div", {
				"data-slot": "sidebar-wrapper",
				style: {
					"--sidebar-width": w,
					"--sidebar-width-icon": E,
					...o
				},
				className: n("group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar", a),
				...c,
				children: s
			})
		})
	});
}
function j({ side: e = "left", variant: t = "sidebar", collapsible: r = "offcanvas", className: i, children: a, ...o }) {
	let { isMobile: s, state: p, openMobile: m, setOpenMobile: h } = k();
	return r === "none" ? /* @__PURE__ */ v("div", {
		"data-slot": "sidebar",
		className: n("flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground", i),
		...o,
		children: a
	}) : s ? /* @__PURE__ */ v(c, {
		open: m,
		onOpenChange: h,
		...o,
		children: /* @__PURE__ */ y(l, {
			"data-sidebar": "sidebar",
			"data-slot": "sidebar",
			"data-mobile": "true",
			className: "w-(--sidebar-width) bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden",
			style: { "--sidebar-width": T },
			side: e,
			children: [/* @__PURE__ */ y(d, {
				className: "sr-only",
				children: [/* @__PURE__ */ v(f, { children: "Sidebar" }), /* @__PURE__ */ v(u, { children: "Displays the mobile sidebar." })]
			}), /* @__PURE__ */ v("div", {
				className: "flex h-full w-full flex-col",
				children: a
			})]
		})
	}) : /* @__PURE__ */ y("div", {
		className: "group peer hidden text-sidebar-foreground md:block",
		"data-state": p,
		"data-collapsible": p === "collapsed" ? r : "",
		"data-variant": t,
		"data-side": e,
		"data-slot": "sidebar",
		children: [/* @__PURE__ */ v("div", {
			"data-slot": "sidebar-gap",
			className: n("relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear", "group-data-[collapsible=offcanvas]:w-0", "group-data-[side=right]:rotate-180", t === "floating" || t === "inset" ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)")
		}), /* @__PURE__ */ v("div", {
			"data-slot": "sidebar-container",
			className: n("fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex", e === "left" ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]" : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]", t === "floating" || t === "inset" ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l", i),
			...o,
			children: /* @__PURE__ */ v("div", {
				"data-sidebar": "sidebar",
				"data-slot": "sidebar-inner",
				className: "flex h-full w-full flex-col bg-sidebar group-data-[variant=floating]:rounded-none group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow-sm",
				children: a
			})
		})]
	});
}
function M({ className: e, onClick: t, ...i }) {
	let { toggleSidebar: o } = k();
	return /* @__PURE__ */ y(a, {
		"data-sidebar": "trigger",
		"data-slot": "sidebar-trigger",
		variant: "ghost",
		size: "icon",
		className: n("size-7", e),
		onClick: (e) => {
			t?.(e), o();
		},
		...i,
		children: [/* @__PURE__ */ v(r, {}), /* @__PURE__ */ v("span", {
			className: "sr-only",
			children: "Toggle Sidebar"
		})]
	});
}
function N({ className: e, ...t }) {
	let { toggleSidebar: r } = k();
	return /* @__PURE__ */ v("button", {
		"data-sidebar": "rail",
		"data-slot": "sidebar-rail",
		"aria-label": "Toggle Sidebar",
		tabIndex: -1,
		onClick: r,
		title: "Toggle Sidebar",
		className: n("absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-sidebar-border sm:flex", "in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize", "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize", "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full hover:group-data-[collapsible=offcanvas]:bg-sidebar", "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2", "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2", e),
		...t
	});
}
function P({ className: e, ...t }) {
	return /* @__PURE__ */ v("main", {
		"data-slot": "sidebar-inset",
		className: n("relative flex w-full flex-1 flex-col bg-background", "md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-none md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2", e),
		...t
	});
}
function F({ className: e, ...t }) {
	return /* @__PURE__ */ v(o, {
		"data-slot": "sidebar-input",
		"data-sidebar": "input",
		className: n("h-8 w-full bg-background shadow-none", e),
		...t
	});
}
function I({ className: e, ...t }) {
	return /* @__PURE__ */ v("div", {
		"data-slot": "sidebar-header",
		"data-sidebar": "header",
		className: n("flex flex-col gap-2 p-2", e),
		...t
	});
}
function L({ className: e, ...t }) {
	return /* @__PURE__ */ v("div", {
		"data-slot": "sidebar-footer",
		"data-sidebar": "footer",
		className: n("flex flex-col gap-2 p-2", e),
		...t
	});
}
function R({ className: e, ...t }) {
	return /* @__PURE__ */ v(s, {
		"data-slot": "sidebar-separator",
		"data-sidebar": "separator",
		className: n("mx-2 w-auto bg-sidebar-border", e),
		...t
	});
}
function z({ className: e, ...t }) {
	return /* @__PURE__ */ v("div", {
		"data-slot": "sidebar-content",
		"data-sidebar": "content",
		className: n("flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden", e),
		...t
	});
}
function B({ className: e, ...t }) {
	return /* @__PURE__ */ v("div", {
		"data-slot": "sidebar-group",
		"data-sidebar": "group",
		className: n("relative flex w-full min-w-0 flex-col p-2", e),
		...t
	});
}
function V({ className: e, asChild: t = !1, ...r }) {
	let a = t ? i.Root : "div";
	return /* @__PURE__ */ v(a, {
		"data-slot": "sidebar-group-label",
		"data-sidebar": "group-label",
		className: n("flex h-8 shrink-0 items-center rounded-none px-2 text-xs font-medium text-sidebar-foreground/70 ring-sidebar-ring outline-hidden transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0", e),
		...r
	});
}
function H({ className: e, asChild: t = !1, ...r }) {
	let a = t ? i.Root : "button";
	return /* @__PURE__ */ v(a, {
		"data-slot": "sidebar-group-action",
		"data-sidebar": "group-action",
		className: n("absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-none p-0 text-sidebar-foreground ring-sidebar-ring outline-hidden transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "after:absolute after:-inset-2 md:after:hidden", "group-data-[collapsible=icon]:hidden", e),
		...r
	});
}
function U({ className: e, ...t }) {
	return /* @__PURE__ */ v("div", {
		"data-slot": "sidebar-group-content",
		"data-sidebar": "group-content",
		className: n("w-full text-sm", e),
		...t
	});
}
function W({ className: e, ...t }) {
	return /* @__PURE__ */ v("ul", {
		"data-slot": "sidebar-menu",
		"data-sidebar": "menu",
		className: n("flex w-full min-w-0 flex-col gap-1", e),
		...t
	});
}
function G({ className: e, ...t }) {
	return /* @__PURE__ */ v("li", {
		"data-slot": "sidebar-menu-item",
		"data-sidebar": "menu-item",
		className: n("group/menu-item relative", e),
		...t
	});
}
var K = t("peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-none p-2 text-left text-sm ring-sidebar-ring outline-hidden transition-[width,height,padding] group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0", {
	variants: {
		variant: {
			default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
			outline: "bg-background shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_var(--sidebar-accent)]"
		},
		size: {
			default: "h-8 text-sm",
			sm: "h-7 text-xs",
			lg: "h-12 text-sm group-data-[collapsible=icon]:p-0!"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function q({ asChild: e = !1, isActive: t = !1, variant: r = "default", size: a = "default", tooltip: o, className: s, ...c }) {
	let l = e ? i.Root : "button", { isMobile: u, state: d } = k(), f = /* @__PURE__ */ v(l, {
		"data-slot": "sidebar-menu-button",
		"data-sidebar": "menu-button",
		"data-size": a,
		"data-active": t,
		className: n(K({
			variant: r,
			size: a
		}), s),
		...c
	});
	return o ? (typeof o == "string" && (o = { children: o }), /* @__PURE__ */ y(m, { children: [/* @__PURE__ */ v(_, {
		asChild: !0,
		children: f
	}), /* @__PURE__ */ v(h, {
		side: "right",
		align: "center",
		hidden: d !== "collapsed" || u,
		...o
	})] })) : f;
}
function J({ className: e, asChild: t = !1, showOnHover: r = !1, ...a }) {
	let o = t ? i.Root : "button";
	return /* @__PURE__ */ v(o, {
		"data-slot": "sidebar-menu-action",
		"data-sidebar": "menu-action",
		className: n("absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-none p-0 text-sidebar-foreground ring-sidebar-ring outline-hidden transition-transform peer-hover/menu-button:text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "after:absolute after:-inset-2 md:after:hidden", "peer-data-[size=sm]/menu-button:top-1", "peer-data-[size=default]/menu-button:top-1.5", "peer-data-[size=lg]/menu-button:top-2.5", "group-data-[collapsible=icon]:hidden", r && "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 peer-data-[active=true]/menu-button:text-sidebar-accent-foreground data-[state=open]:opacity-100 md:opacity-0", e),
		...a
	});
}
function Y({ className: e, ...t }) {
	return /* @__PURE__ */ v("div", {
		"data-slot": "sidebar-menu-badge",
		"data-sidebar": "menu-badge",
		className: n("pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-none px-1 text-xs font-medium text-sidebar-foreground tabular-nums select-none", "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground", "peer-data-[size=sm]/menu-button:top-1", "peer-data-[size=default]/menu-button:top-1.5", "peer-data-[size=lg]/menu-button:top-2.5", "group-data-[collapsible=icon]:hidden", e),
		...t
	});
}
function X({ className: e, showIcon: t = !1, ...r }) {
	return /* @__PURE__ */ y("div", {
		"data-slot": "sidebar-menu-skeleton",
		"data-sidebar": "menu-skeleton",
		className: n("flex h-8 items-center gap-2 rounded-none px-2", e),
		...r,
		children: [t && /* @__PURE__ */ v(p, {
			className: "size-4 rounded-none",
			"data-sidebar": "menu-skeleton-icon"
		}), /* @__PURE__ */ v(p, {
			className: "h-4 max-w-(--skeleton-width) flex-1",
			"data-sidebar": "menu-skeleton-text",
			style: { "--skeleton-width": "70%" }
		})]
	});
}
function Z({ className: e, ...t }) {
	return /* @__PURE__ */ v("ul", {
		"data-slot": "sidebar-menu-sub",
		"data-sidebar": "menu-sub",
		className: n("mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5", "group-data-[collapsible=icon]:hidden", e),
		...t
	});
}
function Q({ className: e, ...t }) {
	return /* @__PURE__ */ v("li", {
		"data-slot": "sidebar-menu-sub-item",
		"data-sidebar": "menu-sub-item",
		className: n("group/menu-sub-item relative", e),
		...t
	});
}
function $({ asChild: e = !1, size: t = "md", isActive: r = !1, className: a, ...o }) {
	let s = e ? i.Root : "a";
	return /* @__PURE__ */ v(s, {
		"data-slot": "sidebar-menu-sub-button",
		"data-sidebar": "menu-sub-button",
		"data-size": t,
		"data-active": r,
		className: n("flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-none px-2 text-sidebar-foreground ring-sidebar-ring outline-hidden hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground", "data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground", t === "sm" && "text-xs", t === "md" && "text-sm", "group-data-[collapsible=icon]:hidden", a),
		...o
	});
}
export { M as C, R as S, Z as _, H as a, A as b, I as c, W as d, J as f, X as g, G as h, B as i, F as l, q as m, z as n, U as o, Y as p, L as r, V as s, j as t, P as u, $ as v, k as w, N as x, Q as y };

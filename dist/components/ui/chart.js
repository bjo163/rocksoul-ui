"use client";
import * as e from "react";
import { t } from "../../cn-T5aAJ5N8.js";
import * as n from "recharts";
import { Fragment as r, jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/ui/chart.tsx
var o = {
	light: "",
	dark: ":is(.dark, [data-theme=dark])"
}, s = {
	width: 320,
	height: 200
}, c = e.createContext(null);
function l() {
	let t = e.useContext(c);
	if (!t) throw Error("useChart must be used within a <ChartContainer />");
	return t;
}
function u({ id: r, className: o, children: l, config: u, initialDimension: f = s, ...p }) {
	let m = e.useId(), h = `chart-${r ?? m.replace(/:/g, "")}`;
	return /* @__PURE__ */ i(c.Provider, {
		value: { config: u },
		children: /* @__PURE__ */ a("div", {
			"data-slot": "chart",
			"data-chart": h,
			className: t("flex aspect-video justify-center text-xs [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke]]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke]]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-polar-grid_[stroke]]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke]]:stroke-border [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke]]:stroke-transparent [&_.recharts-surface]:outline-hidden", o),
			...p,
			children: [/* @__PURE__ */ i(d, {
				id: h,
				config: u
			}), /* @__PURE__ */ i(n.ResponsiveContainer, {
				initialDimension: f,
				children: l
			})]
		})
	});
}
var d = ({ id: e, config: t }) => {
	let n = Object.entries(t).filter(([, e]) => e.theme ?? e.color);
	return n.length ? /* @__PURE__ */ i("style", { dangerouslySetInnerHTML: { __html: Object.entries(o).map(([t, r]) => `
${r} [data-chart=${e}] {
${n.map(([e, n]) => {
		let r = n.theme?.[t] ?? n.color;
		return r ? `  --color-${e}: ${r};` : null;
	}).join("\n")}
}
`).join("\n") } }) : null;
}, f = n.Tooltip;
function p({ active: n, payload: o, className: s, indicator: c = "dot", hideLabel: u = !1, hideIndicator: d = !1, label: f, labelFormatter: p, labelClassName: m, formatter: h, color: _, nameKey: v, labelKey: y }) {
	let { config: b } = l(), x = e.useMemo(() => {
		if (u || !o?.length) return null;
		let [e] = o, n = `${y ?? e?.dataKey ?? e?.name ?? "value"}`, r = g(b, e, n), a = !y && typeof f == "string" ? b[f]?.label ?? f : r?.label;
		return p ? /* @__PURE__ */ i("div", {
			className: t("font-medium", m),
			children: p(a, o)
		}) : a ? /* @__PURE__ */ i("div", {
			className: t("font-medium", m),
			children: a
		}) : null;
	}, [
		f,
		p,
		o,
		u,
		m,
		b,
		y
	]);
	if (!n || !o?.length) return null;
	let S = o.length === 1 && c !== "dot";
	return /* @__PURE__ */ a("div", {
		className: t("grid min-w-[8rem] items-start gap-1.5 rounded-none border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl", s),
		children: [S ? null : x, /* @__PURE__ */ i("div", {
			className: "grid gap-1.5",
			children: o.filter((e) => e.type !== "none").map((e, n) => {
				let o = `${v ?? e.name ?? e.dataKey ?? "value"}`, s = g(b, e, o), l = _ ?? e.payload?.fill ?? e.color;
				return /* @__PURE__ */ i("div", {
					className: t("flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-muted-foreground", c === "dot" && "items-center"),
					children: h && e?.value !== void 0 && e.name ? h(e.value, e.name, e, n, e.payload) : /* @__PURE__ */ a(r, { children: [s?.icon ? /* @__PURE__ */ i(s.icon, {}) : !d && /* @__PURE__ */ i("div", {
						className: t("shrink-0 rounded-[2px] border-(--color-border) bg-(--color-bg)", {
							"h-2.5 w-2.5": c === "dot",
							"w-1": c === "line",
							"w-0 border-[1.5px] border-dashed bg-transparent": c === "dashed",
							"my-0.5": S && c === "dashed"
						}),
						style: {
							"--color-bg": l,
							"--color-border": l
						}
					}), /* @__PURE__ */ a("div", {
						className: t("flex flex-1 justify-between leading-none", S ? "items-end" : "items-center"),
						children: [/* @__PURE__ */ a("div", {
							className: "grid gap-1.5",
							children: [S ? x : null, /* @__PURE__ */ i("span", {
								className: "text-muted-foreground",
								children: s?.label ?? e.name
							})]
						}), e.value != null && /* @__PURE__ */ i("span", {
							className: "font-mono font-medium text-foreground tabular-nums",
							children: typeof e.value == "number" ? e.value.toLocaleString() : String(e.value)
						})]
					})] })
				}, n);
			})
		})]
	});
}
var m = n.Legend;
function h({ className: e, hideIcon: n = !1, payload: r, verticalAlign: o = "bottom", nameKey: s }) {
	let { config: c } = l();
	return r?.length ? /* @__PURE__ */ i("div", {
		className: t("flex items-center justify-center gap-4", o === "top" ? "pb-3" : "pt-3", e),
		children: r.filter((e) => e.type !== "none").map((e, r) => {
			let o = `${s ?? e.dataKey ?? "value"}`, l = g(c, e, o);
			return /* @__PURE__ */ a("div", {
				className: t("flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3 [&>svg]:text-muted-foreground"),
				children: [l?.icon && !n ? /* @__PURE__ */ i(l.icon, {}) : /* @__PURE__ */ i("div", {
					className: "h-2 w-2 shrink-0 rounded-[2px]",
					style: { backgroundColor: e.color }
				}), l?.label]
			}, r);
		})
	}) : null;
}
function g(e, t, n) {
	if (typeof t != "object" || !t) return;
	let r = "payload" in t && typeof t.payload == "object" && t.payload !== null ? t.payload : void 0, i = n;
	return n in t && typeof t[n] == "string" ? i = t[n] : r && n in r && typeof r[n] == "string" && (i = r[n]), i in e ? e[i] : e[n];
}
export { u as ChartContainer, m as ChartLegend, h as ChartLegendContent, d as ChartStyle, f as ChartTooltip, p as ChartTooltipContent };

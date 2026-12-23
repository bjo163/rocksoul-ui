"use client";
import * as e from "react";
import { ArrowDownIcon as t, ChevronDownIcon as n, ChevronLeftIcon as r, ChevronRight as i, ChevronUpIcon as a } from "../ui/icons.js";
import { Button as o } from "../ui/button.js";
import { NativeSelect as s } from "../ui/native-select.js";
import { Checkbox as c } from "../ui/checkbox.js";
import { Input as ee } from "../ui/input.js";
import { Table as te, TableBody as ne, TableCell as l, TableHead as u, TableHeader as re, TableRow as d } from "../ui/table.js";
import { t as ie } from "../../cn-T5aAJ5N8.js";
import { jsx as f, jsxs as p } from "react/jsx-runtime";
// src/components/organisms/data-table.tsx
function m(m) {
	let { data: h, columns: g, getRowId: _ = (e, t) => String(t), selectable: v = !1, selectedRowIds: y, onSelectedRowIdsChange: ae, emptyState: oe = "No results.", noResultsState: se = "No matching results.", loading: ce = !1, loadingState: le = "Loading…", error: b, caption: x, className: ue, toolbar: S, filter: C, onFilterChange: w, filterPlaceholder: de = "Filter results…", bulkActions: T, page: E, defaultPage: et = 1, pageSize: D, defaultPageSize: tt = 10, pageCount: O, onPageChange: nt, onPageSizeChange: k, pageSizeOptions: rt = [
		10,
		25,
		50
	], density: A = "comfortable", onDensityChange: j, visibleColumnIds: M, onVisibleColumnIdsChange: N, renderExpanded: P, expandedRowIds: F, onExpandedRowIdsChange: it } = m, [I, at] = e.useState(null), [ot, st] = e.useState([]), [ct, lt] = e.useState(""), [ut, L] = e.useState(et), [dt, en] = e.useState(tt), [tn, nn] = e.useState(() => g.filter((e) => e.visible !== !1).map((e) => e.id)), [rn, an] = e.useState([]), R = y ?? ot, z = C ?? ct, B = E ?? ut, V = D ?? dt, H = M ?? tn, U = F ?? rn, W = (e) => {
		y === void 0 && st(e), ae?.(e);
	}, on = (e) => {
		C === void 0 && lt(e), w?.(e), E === void 0 && L(1);
	}, G = (e) => {
		E === void 0 && L(e), nt?.(e);
	}, sn = (e) => {
		D === void 0 && en(e), k?.(e), G(1);
	}, cn = (e) => {
		F === void 0 && an(e), it?.(e);
	}, K = g.filter((e) => H.includes(e.id)), q = e.useMemo(() => {
		let e = z.trim().toLowerCase();
		return e ? h.filter((t) => K.some((n) => {
			if (n.filterable === !1) return !1;
			let r = n.filterValue ? n.filterValue(t) : n.sortValue?.(t);
			return String(r ?? "").toLowerCase().includes(e);
		})) : h;
	}, [
		K,
		h,
		z
	]), J = e.useMemo(() => {
		if (!I) return q;
		let e = g.find((e) => e.id === I.id);
		return e?.sortValue ? [...q].sort((t, n) => {
			let r = e.sortValue?.(t), i = e.sortValue?.(n);
			if (r === i) return 0;
			if (r == null) return 1;
			if (i == null) return -1;
			let a = r < i ? -1 : 1;
			return I.direction === "asc" ? a : -a;
		}) : q;
	}, [
		g,
		q,
		I
	]), Y = Math.max(1, O ?? Math.ceil(J.length / V)), X = O === void 0 ? J.slice((B - 1) * V, B * V) : J, Z = X.map(_), Q = Z.length > 0 && Z.every((e) => R.includes(e)), ln = (e) => {
		e.sortable && e.sortValue && at((t) => t?.id === e.id ? t.direction === "asc" ? {
			id: e.id,
			direction: "desc"
		} : null : {
			id: e.id,
			direction: "asc"
		});
	}, un = (e) => {
		let t = H.includes(e) ? H.filter((t) => t !== e) : [...H, e];
		t.length && (M === void 0 && nn(t), N?.(t));
	}, dn = (e) => cn(U.includes(e) ? U.filter((t) => t !== e) : [...U, e]), $ = K.length + +!!v + +!!P, er = A === "compact" ? "[&_td]:py-1 [&_th]:h-8" : A === "spacious" ? "[&_td]:py-4 [&_th]:h-12" : "";
	return /* @__PURE__ */ p("div", {
		"data-slot": "data-table",
		className: ie("w-full space-y-3", ue),
		children: [
			S || w || T?.length || j || N ? /* @__PURE__ */ p("div", {
				className: "flex flex-wrap items-center gap-2",
				"data-slot": "data-table-toolbar",
				children: [
					w ? /* @__PURE__ */ f(ee, {
						value: z,
						onChange: (e) => on(e.target.value),
						placeholder: de,
						"aria-label": "Filter table",
						className: "max-w-xs"
					}) : null,
					S,
					T?.map((e, t) => /* @__PURE__ */ f(o, {
						size: "sm",
						variant: e.variant ?? "outline",
						disabled: e.disabled || R.length === 0,
						onClick: () => e.onSelect(R),
						children: e.label
					}, t)),
					j ? /* @__PURE__ */ f("div", {
						className: "ml-auto flex gap-1",
						role: "group",
						"aria-label": "Table density",
						children: [
							"compact",
							"comfortable",
							"spacious"
						].map((e) => /* @__PURE__ */ f(o, {
							size: "sm",
							variant: A === e ? "secondary" : "ghost",
							onClick: () => j(e),
							children: e
						}, e))
					}) : null,
					N ? /* @__PURE__ */ f("div", {
						className: "flex gap-1",
						role: "group",
						"aria-label": "Visible columns",
						children: g.map((e) => /* @__PURE__ */ f(o, {
							size: "sm",
							variant: H.includes(e.id) ? "secondary" : "ghost",
							"aria-pressed": H.includes(e.id),
							onClick: () => un(e.id),
							children: e.id
						}, e.id))
					}) : null
				]
			}) : null,
			/* @__PURE__ */ p(te, { children: [
				x ? /* @__PURE__ */ f("caption", {
					className: "sr-only",
					children: x
				}) : null,
				/* @__PURE__ */ f(re, { children: /* @__PURE__ */ p(d, {
					className: er,
					children: [
						v ? /* @__PURE__ */ f(u, {
							className: "w-10",
							children: /* @__PURE__ */ f(c, {
								"aria-label": "Select all rows",
								checked: Q ? !0 : Z.some((e) => R.includes(e)) ? "indeterminate" : !1,
								onCheckedChange: () => W(Q ? R.filter((e) => !Z.includes(e)) : [.../* @__PURE__ */ new Set([...R, ...Z])])
							})
						}) : null,
						P ? /* @__PURE__ */ f(u, {
							className: "w-10",
							children: /* @__PURE__ */ f("span", {
								className: "sr-only",
								children: "Expand"
							})
						}) : null,
						K.map((e) => /* @__PURE__ */ f(u, {
							className: e.className,
							"aria-sort": I?.id === e.id ? I.direction === "asc" ? "ascending" : "descending" : void 0,
							children: e.sortable && e.sortValue ? /* @__PURE__ */ p(o, {
								variant: "ghost",
								size: "sm",
								className: "-ml-3",
								onClick: () => ln(e),
								children: [
									e.header,
									I?.id === e.id ? I.direction === "asc" ? /* @__PURE__ */ f(a, { "aria-hidden": "true" }) : /* @__PURE__ */ f(t, { "aria-hidden": "true" }) : /* @__PURE__ */ f(n, { "aria-hidden": "true" }),
									/* @__PURE__ */ p("span", {
										className: "sr-only",
										children: ["Sort by ", String(e.header)]
									})
								]
							}) : e.header
						}, e.id))
					]
				}) }),
				/* @__PURE__ */ f(ne, {
					className: er,
					children: ce ? /* @__PURE__ */ f(d, { children: /* @__PURE__ */ f(l, {
						colSpan: $,
						className: "h-24 text-center",
						"aria-live": "polite",
						children: le
					}) }) : b ? /* @__PURE__ */ f(d, { children: /* @__PURE__ */ f(l, {
						colSpan: $,
						className: "h-24 text-center text-destructive",
						role: "alert",
						children: b
					}) }) : X.length === 0 ? /* @__PURE__ */ f(d, { children: /* @__PURE__ */ f(l, {
						colSpan: $,
						className: "h-24 text-center",
						children: z ? se : oe
					}) }) : X.map((t, r) => {
						let i = _(t, r), s = U.includes(i);
						return /* @__PURE__ */ p(e.Fragment, { children: [/* @__PURE__ */ p(d, {
							"data-state": R.includes(i) ? "selected" : void 0,
							"aria-expanded": P ? s : void 0,
							children: [
								v ? /* @__PURE__ */ f(l, { children: /* @__PURE__ */ f(c, {
									"aria-label": `Select row ${i}`,
									checked: R.includes(i),
									onCheckedChange: () => W(R.includes(i) ? R.filter((e) => e !== i) : [...R, i])
								}) }) : null,
								P ? /* @__PURE__ */ f(l, { children: /* @__PURE__ */ f(o, {
									variant: "ghost",
									size: "icon",
									"aria-label": s ? `Collapse row ${i}` : `Expand row ${i}`,
									"aria-expanded": s,
									onClick: () => dn(i),
									children: f(s ? a : n, {})
								}) }) : null,
								K.map((e) => /* @__PURE__ */ f(l, {
									className: e.className,
									children: e.accessor ? e.accessor(t) : null
								}, e.id))
							]
						}), P && s ? /* @__PURE__ */ f(d, { children: /* @__PURE__ */ f(l, {
							colSpan: $,
							children: P(t)
						}) }) : null] }, i);
					})
				})
			] }),
			Y > 1 || k ? /* @__PURE__ */ p("div", {
				className: "flex flex-wrap items-center justify-between gap-2 text-sm",
				"data-slot": "data-table-pagination",
				"aria-label": "Table pagination",
				children: [/* @__PURE__ */ p("span", { children: [
					"Page ",
					Math.min(B, Y),
					" of ",
					Y
				] }), /* @__PURE__ */ p("div", {
					className: "flex items-center gap-1",
					children: [
						/* @__PURE__ */ f(o, {
							variant: "outline",
							size: "icon",
							"aria-label": "Previous page",
							disabled: B <= 1,
							onClick: () => G(Math.max(1, B - 1)),
							children: /* @__PURE__ */ f(r, {})
						}),
						/* @__PURE__ */ f(o, {
							variant: "outline",
							size: "icon",
							"aria-label": "Next page",
							disabled: B >= Y,
							onClick: () => G(Math.min(Y, B + 1)),
							children: /* @__PURE__ */ f(i, {})
						}),
						k ? /* @__PURE__ */ f(s, {
							"aria-label": "Rows per page",
							value: V,
							onChange: (e) => sn(Number(e.target.value)),
							children: rt.map((e) => /* @__PURE__ */ p("option", {
								value: e,
								children: [e, " / page"]
							}, e))
						}) : null
					]
				})]
			}) : null
		]
	});
}
export { m as DataTable };

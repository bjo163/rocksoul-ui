"use client";
import * as e from "react";
import { t } from "../../cn-T5aAJ5N8.js";
import { ChevronDownIcon as n, ChevronLeftIcon as r, ChevronRight as i } from "./icons.js";
import { DayPicker as a, getDefaultClassNames as o } from "react-day-picker";
import { Button as s, buttonVariants as c } from "./button.js";
import { jsx as l } from "react/jsx-runtime";
// src/components/ui/calendar.tsx
function u({ className: e, classNames: s, showOutsideDays: u = !0, captionLayout: f = "label", buttonVariant: p = "ghost", formatters: m, components: h, ...g }) {
	let _ = o();
	return /* @__PURE__ */ l(a, {
		showOutsideDays: u,
		className: t("group/calendar bg-background p-3 [--cell-size:--spacing(8)] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent", String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`, String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`, e),
		captionLayout: f,
		formatters: {
			formatMonthDropdown: (e) => e.toLocaleString("default", { month: "short" }),
			...m
		},
		classNames: {
			root: t("w-fit", _.root),
			months: t("relative flex flex-col gap-4 md:flex-row", _.months),
			month: t("flex w-full flex-col gap-4", _.month),
			nav: t("absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1", _.nav),
			button_previous: t(c({ variant: p }), "size-(--cell-size) p-0 select-none aria-disabled:opacity-50", _.button_previous),
			button_next: t(c({ variant: p }), "size-(--cell-size) p-0 select-none aria-disabled:opacity-50", _.button_next),
			month_caption: t("flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)", _.month_caption),
			dropdowns: t("flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium", _.dropdowns),
			dropdown_root: t("relative rounded-none border border-input shadow-xs has-focus:border-ring has-focus:ring-[3px] has-focus:ring-ring/50", _.dropdown_root),
			dropdown: t("absolute inset-0 bg-popover opacity-0", _.dropdown),
			caption_label: t("font-medium select-none", f === "label" ? "text-sm" : "flex h-8 items-center gap-1 rounded-none pr-1 pl-2 text-sm [&>svg]:size-3.5 [&>svg]:text-muted-foreground", _.caption_label),
			month_grid: t("w-full border-collapse", _.month_grid),
			weekdays: t("flex", _.weekdays),
			weekday: t("flex-1 rounded-none text-[0.8rem] font-normal text-muted-foreground select-none", _.weekday),
			week: t("mt-2 flex w-full", _.week),
			week_number_header: t("w-(--cell-size) select-none", _.week_number_header),
			week_number: t("text-[0.8rem] text-muted-foreground select-none", _.week_number),
			day: t("group/day relative aspect-square h-full w-full p-0 text-center select-none [&:last-child[data-selected=true]_button]:rounded-r-md", g.showWeekNumber ? "[&:nth-child(2)[data-selected=true]_button]:rounded-l-md" : "[&:first-child[data-selected=true]_button]:rounded-l-md", _.day),
			range_start: t("rounded-l-md bg-accent", _.range_start),
			range_middle: t("rounded-none", _.range_middle),
			range_end: t("rounded-r-md bg-accent", _.range_end),
			today: t("rounded-none bg-accent text-accent-foreground data-[selected=true]:rounded-none", _.today),
			outside: t("text-muted-foreground aria-selected:text-muted-foreground", _.outside),
			disabled: t("text-muted-foreground opacity-50", _.disabled),
			hidden: t("invisible", _.hidden),
			...s
		},
		components: {
			Root: ({ className: e, rootRef: n, ...r }) => /* @__PURE__ */ l("div", {
				"data-slot": "calendar",
				ref: n,
				className: t(e),
				...r
			}),
			Chevron: ({ className: e, orientation: a, ...o }) => l(a === "left" ? r : a === "right" ? i : n, {
				className: t("size-4", e),
				...o
			}),
			DayButton: d,
			WeekNumber: ({ children: e, ...t }) => /* @__PURE__ */ l("td", {
				...t,
				children: /* @__PURE__ */ l("div", {
					className: "flex size-(--cell-size) items-center justify-center text-center",
					children: e
				})
			}),
			...h
		},
		...g
	});
}
function d({ className: n, day: r, modifiers: i, ...a }) {
	let c = o(), u = e.useRef(null);
	return e.useEffect(() => {
		i.focused && u.current?.focus();
	}, [i.focused]), /* @__PURE__ */ l(s, {
		ref: u,
		variant: "ghost",
		size: "icon",
		"data-day": r.date.toLocaleDateString(),
		"data-selected-single": i.selected && !i.range_start && !i.range_end && !i.range_middle,
		"data-range-start": i.range_start,
		"data-range-end": i.range_end,
		"data-range-middle": i.range_middle,
		className: t("flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 leading-none font-normal group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-[3px] group-data-[focused=true]/day:ring-ring/50 data-[range-end=true]:rounded-none data-[range-end=true]:rounded-r-md data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:rounded-none data-[range-start=true]:rounded-l-md data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground dark:hover:text-accent-foreground [&>span]:text-xs [&>span]:opacity-70", c.day, n),
		...a
	});
}
export { u as Calendar, d as CalendarDayButton };

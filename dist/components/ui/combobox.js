"use client";
import * as e from "react";
import { Combobox as t } from "@base-ui/react";
import { t as n } from "../../cn-T5aAJ5N8.js";
import { CheckIcon as r, ChevronDownIcon as i, XIcon as a } from "./icons.js";
import { Button as o } from "./button.js";
import { InputGroup as s, InputGroupAddon as c, InputGroupButton as l, InputGroupInput as u } from "./input-group.js";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
// src/components/ui/combobox.tsx
var p = t.Root;
function m({ ...e }) {
	return /* @__PURE__ */ d(t.Value, {
		"data-slot": "combobox-value",
		...e
	});
}
function h({ className: e, children: r, ...a }) {
	return /* @__PURE__ */ f(t.Trigger, {
		"data-slot": "combobox-trigger",
		className: n("[&_svg:not([class*='size-'])]:size-4", e),
		...a,
		children: [r, /* @__PURE__ */ d(i, {
			"data-slot": "combobox-trigger-icon",
			className: "pointer-events-none size-4 text-muted-foreground"
		})]
	});
}
function g({ className: e, ...r }) {
	return /* @__PURE__ */ d(t.Clear, {
		"data-slot": "combobox-clear",
		render: /* @__PURE__ */ d(l, {
			variant: "ghost",
			size: "icon-xs"
		}),
		className: n(e),
		...r,
		children: /* @__PURE__ */ d(a, { className: "pointer-events-none" })
	});
}
function _({ className: e, children: r, disabled: i = !1, showTrigger: a = !0, showClear: o = !1, ...p }) {
	return /* @__PURE__ */ f(s, {
		className: n("w-auto", e),
		children: [
			/* @__PURE__ */ d(t.Input, {
				render: /* @__PURE__ */ d(u, { disabled: i }),
				...p
			}),
			/* @__PURE__ */ f(c, {
				align: "inline-end",
				children: [a && /* @__PURE__ */ d(l, {
					size: "icon-xs",
					variant: "ghost",
					asChild: !0,
					"data-slot": "input-group-button",
					className: "group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent",
					disabled: i,
					children: /* @__PURE__ */ d(h, {})
				}), o && /* @__PURE__ */ d(g, { disabled: i })]
			}),
			r
		]
	});
}
function v({ className: e, side: r = "bottom", sideOffset: i = 6, align: a = "start", alignOffset: o = 0, anchor: s, ...c }) {
	return /* @__PURE__ */ d(t.Portal, { children: /* @__PURE__ */ d(t.Positioner, {
		side: r,
		sideOffset: i,
		align: a,
		alignOffset: o,
		anchor: s,
		className: "isolate z-50",
		children: /* @__PURE__ */ d(t.Popup, {
			"data-slot": "combobox-content",
			"data-chips": !!s,
			className: n("group/combobox-content relative max-h-96 w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden rounded-none bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[chips=true]:min-w-(--anchor-width) data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 *:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:h-8 *:data-[slot=input-group]:border-input/30 *:data-[slot=input-group]:bg-input/30 *:data-[slot=input-group]:shadow-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", e),
			...c
		})
	}) });
}
function y({ className: e, ...r }) {
	return /* @__PURE__ */ d(t.List, {
		"data-slot": "combobox-list",
		className: n("max-h-[min(calc(--spacing(96)---spacing(9)),calc(var(--available-height)---spacing(9)))] scroll-py-1 overflow-y-auto p-1 data-empty:p-0", e),
		...r
	});
}
function b({ className: e, children: i, ...a }) {
	return /* @__PURE__ */ f(t.Item, {
		"data-slot": "combobox-item",
		className: n("relative flex w-full cursor-default items-center gap-2 rounded-none py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", e),
		...a,
		children: [i, /* @__PURE__ */ d(t.ItemIndicator, {
			"data-slot": "combobox-item-indicator",
			render: /* @__PURE__ */ d("span", { className: "pointer-events-none absolute right-2 flex size-4 items-center justify-center" }),
			children: /* @__PURE__ */ d(r, { className: "pointer-events-none size-4 pointer-coarse:size-5" })
		})]
	});
}
function x({ className: e, ...r }) {
	return /* @__PURE__ */ d(t.Group, {
		"data-slot": "combobox-group",
		className: n(e),
		...r
	});
}
function S({ className: e, ...r }) {
	return /* @__PURE__ */ d(t.GroupLabel, {
		"data-slot": "combobox-label",
		className: n("px-2 py-1.5 text-xs text-muted-foreground pointer-coarse:px-3 pointer-coarse:py-2 pointer-coarse:text-sm", e),
		...r
	});
}
function C({ ...e }) {
	return /* @__PURE__ */ d(t.Collection, {
		"data-slot": "combobox-collection",
		...e
	});
}
function w({ className: e, ...r }) {
	return /* @__PURE__ */ d(t.Empty, {
		"data-slot": "combobox-empty",
		className: n("hidden w-full justify-center py-2 text-center text-sm text-muted-foreground group-data-empty/combobox-content:flex", e),
		...r
	});
}
function T({ className: e, ...r }) {
	return /* @__PURE__ */ d(t.Separator, {
		"data-slot": "combobox-separator",
		className: n("-mx-1 my-1 h-px bg-border", e),
		...r
	});
}
function E({ className: e, ...r }) {
	return /* @__PURE__ */ d(t.Chips, {
		"data-slot": "combobox-chips",
		className: n("flex min-h-9 flex-wrap items-center gap-1.5 rounded-none border border-input bg-transparent bg-clip-padding px-2.5 py-1.5 text-sm shadow-xs transition-[color,box-shadow] focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50 has-aria-invalid:border-destructive has-aria-invalid:ring-[3px] has-aria-invalid:ring-destructive/20 has-data-[slot=combobox-chip]:px-1.5 dark:bg-input/30 dark:has-aria-invalid:border-destructive/50 dark:has-aria-invalid:ring-destructive/40", e),
		...r
	});
}
function D({ className: e, children: r, showRemove: i = !0, ...s }) {
	return /* @__PURE__ */ f(t.Chip, {
		"data-slot": "combobox-chip",
		className: n("flex h-[calc(--spacing(5.5))] w-fit items-center justify-center gap-1 rounded-none bg-muted px-1.5 text-xs font-medium whitespace-nowrap text-foreground has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50 has-data-[slot=combobox-chip-remove]:pr-0", e),
		...s,
		children: [r, i && /* @__PURE__ */ d(t.ChipRemove, {
			render: /* @__PURE__ */ d(o, {
				variant: "ghost",
				size: "icon-xs"
			}),
			className: "-ml-1 opacity-50 hover:opacity-100",
			"data-slot": "combobox-chip-remove",
			children: /* @__PURE__ */ d(a, { className: "pointer-events-none" })
		})]
	});
}
function O({ className: e, children: r, ...i }) {
	return /* @__PURE__ */ d(t.Input, {
		"data-slot": "combobox-chip-input",
		className: n("min-w-16 flex-1 outline-none", e),
		...i
	});
}
function k() {
	return e.useRef(null);
}
export { p as Combobox, D as ComboboxChip, E as ComboboxChips, O as ComboboxChipsInput, C as ComboboxCollection, v as ComboboxContent, w as ComboboxEmpty, x as ComboboxGroup, _ as ComboboxInput, b as ComboboxItem, S as ComboboxLabel, y as ComboboxList, T as ComboboxSeparator, h as ComboboxTrigger, m as ComboboxValue, k as useComboboxAnchor };

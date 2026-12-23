import { Pagination as e } from "../ui/pagination.js";
import { Button as t } from "../ui/button.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
// src/components/molecules/pagination.tsx
function i({ page: i = 1, pages: a = 1, onPageChange: o }) {
	return /* @__PURE__ */ r(e, {
		"aria-label": "Pagination",
		className: "flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4",
		children: [
			/* @__PURE__ */ n(t, {
				variant: "ghost",
				disabled: i <= 1,
				onClick: () => void o?.(i - 1),
				children: "Previous"
			}),
			/* @__PURE__ */ r("span", {
				className: "mw-meta text-muted-foreground",
				children: [
					"Page ",
					i,
					" / ",
					a
				]
			}),
			/* @__PURE__ */ n(t, {
				variant: "ghost",
				disabled: i >= a,
				onClick: () => void o?.(i + 1),
				children: "Next"
			})
		]
	});
}
export { i as SimplePagination };

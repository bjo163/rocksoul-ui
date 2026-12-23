"use client";
import { CircleCheckIcon as e, InfoIcon as t, Loader2Icon as n, OctagonXIcon as r, TriangleAlertIcon as i } from "./icons.js";
import { useEffect as a, useState as o } from "react";
import { Toaster as s } from "sonner";
import { jsx as c } from "react/jsx-runtime";
// src/components/ui/sonner.tsx
var l = ({ ...l }) => {
	let [u, d] = o("dark");
	return a(() => {
		let e = document.documentElement, t = () => d(e.dataset.theme === "light" || e.classList.contains("light") ? "light" : "dark");
		t();
		let n = new MutationObserver(t);
		return n.observe(e, {
			attributes: !0,
			attributeFilter: ["data-theme", "class"]
		}), () => n.disconnect();
	}, []), /* @__PURE__ */ c(s, {
		theme: u,
		className: "toaster group",
		icons: {
			success: /* @__PURE__ */ c(e, { className: "size-4" }),
			info: /* @__PURE__ */ c(t, { className: "size-4" }),
			warning: /* @__PURE__ */ c(i, { className: "size-4" }),
			error: /* @__PURE__ */ c(r, { className: "size-4" }),
			loading: /* @__PURE__ */ c(n, { className: "size-4 animate-spin" })
		},
		style: {
			"--normal-bg": "var(--mw-surface-overlay)",
			"--normal-text": "var(--mw-text-primary)",
			"--normal-border": "var(--mw-border-default)",
			"--border-radius": "0px"
		},
		...l
	});
};
export { l as Toaster };

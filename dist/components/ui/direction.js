"use client";
import "react";
import { Direction as e } from "radix-ui";
import { jsx as t } from "react/jsx-runtime";
// src/components/ui/direction.tsx
function n({ dir: n, direction: r, children: i }) {
	return /* @__PURE__ */ t(e.DirectionProvider, {
		dir: r ?? n,
		children: i
	});
}
var r = e.useDirection;
export { n as DirectionProvider, r as useDirection };

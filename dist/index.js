import { t as e } from "./ui-X1lMx3sZ.js";
import { t } from "./cn-T5aAJ5N8.js";
import { A as n, C as r, D as i, E as a, O as o, S as s, T as c, _ as l, a as u, b as d, c as f, d as p, f as m, g as h, h as g, i as _, j as v, k as y, l as ee, m as te, o as ne, p as re, r as ie, s as ae, u as oe, v as se, w as ce, x as le, y as ue } from "./asset-aWufA1J0.js";
import { Fragment as b, jsx as x, jsxs as S } from "react/jsx-runtime";
import { createContext as de, useContext as et, useEffect as C, useId as w, useMemo as tt, useState as T } from "react";
import { cva as nt } from "class-variance-authority";
import { Badge as rt } from "./components/ui/badge.js";
import { Button as E } from "./components/ui/button.js";
import { Input as D } from "./components/ui/input.js";
import { Dialog as it, DialogContent as at, DialogDescription as ot, DialogFooter as st, DialogHeader as ct, DialogTitle as lt } from "./components/ui/dialog.js";
import { Textarea as ut } from "./components/ui/textarea.js";
import { Avatar as dt, AvatarFallback as en, AvatarImage as tn } from "./components/ui/avatar.js";
import { Sheet as nn, SheetContent as rn, SheetFooter as an, SheetHeader as on, SheetTitle as sn } from "./components/ui/sheet.js";
import { NativeSelect as cn } from "./components/ui/native-select.js";
import { Checkbox as ln } from "./components/ui/checkbox.js";
import { Field as O, FieldContent as un, FieldDescription as k, FieldLabel as A } from "./components/ui/field.js";
import { SimplePagination as dn } from "./components/molecules/pagination.js";
import { Switch as er } from "./components/ui/switch.js";
import { Label as j } from "./components/ui/label.js";
import { RadioGroup as tr, RadioGroupItem as nr } from "./components/ui/radio-group.js";
import { Select as rr, SelectContent as ir, SelectItem as ar, SelectTrigger as or, SelectValue as sr } from "./components/ui/select.js";
import { Separator as cr } from "./components/ui/separator.js";
import { Skeleton as lr } from "./components/ui/skeleton.js";
import { SearchInput as ur } from "./components/molecules/search-input.js";
import { DataTable as dr } from "./components/organisms/data-table.js";
import { FilterBar as ei } from "./components/organisms/filter-bar.js";
import { DetailPanel as ti } from "./components/organisms/detail-panel.js";
import { ContentState as ni, EmptyState as ri, ErrorState as ii, LoadingState as ai } from "./components/organisms/content-states.js";
import { Timeline as oi } from "./components/organisms/timeline.js";
import { AttachmentList as si } from "./components/organisms/attachment-list.js";
import { FormSection as ci } from "./components/organisms/form-section.js";
import { FormFooter as li } from "./components/organisms/form-footer.js";
import { Tabs as ui, TabsContent as di, TabsList as ea, TabsTrigger as ta } from "./components/ui/tabs.js";
// src/tokens.ts
var na = {
	color: {
		brand: {
			crimson: "var(--mw-brand-crimson)",
			crimsonDark: "var(--mw-brand-crimson-dark)",
			crimsonSoft: "var(--mw-brand-crimson-soft)"
		},
		status: {
			supported: "var(--mw-status-supported)",
			verified: "var(--mw-status-verified)",
			contested: "var(--mw-status-contested)",
			partial: "var(--mw-status-partial)",
			unresolved: "var(--mw-status-unresolved)",
			restricted: "var(--mw-status-restricted)",
			prohibited: "var(--mw-status-prohibited)",
			info: "var(--mw-status-info)",
			foreground: {
				supported: "var(--mw-status-supported-fg)",
				verified: "var(--mw-status-verified-fg)",
				contested: "var(--mw-status-contested-fg)",
				partial: "var(--mw-status-partial-fg)",
				unresolved: "var(--mw-status-unresolved-fg)",
				restricted: "var(--mw-status-restricted-fg)",
				prohibited: "var(--mw-status-prohibited-fg)",
				info: "var(--mw-status-info-fg)"
			}
		},
		rgbl: {
			red: "var(--mw-rgbl-red)",
			green: "var(--mw-rgbl-green)",
			blue: "var(--mw-rgbl-blue)",
			light: "var(--mw-rgbl-light)",
			foreground: {
				red: "var(--mw-rgbl-red-fg)",
				green: "var(--mw-rgbl-green-fg)",
				blue: "var(--mw-rgbl-blue-fg)",
				light: "var(--mw-rgbl-light-fg)"
			}
		}
	},
	breakpoint: {
		mobile: 390,
		tablet: 768,
		desktop: 1024,
		wide: 1440
	},
	size: {
		touchMin: 44,
		sidebar: 272,
		reading: 720,
		wide: 1200
	},
	motion: {
		fast: 120,
		base: 220,
		slow: 420,
		cinematic: 900
	}
}, ra = {
	mark: "brand/logo-mark.svg",
	horizontal: "brand/logo-horizontal.svg",
	stacked: "brand/logo-stacked.svg",
	wordmark: "brand/wordmark.svg",
	monochrome: "brand/logo-monochrome.svg",
	ecosystemLockup: "brand/rocksoul-lockup.svg",
	favicon: "brand/favicon.svg",
	appleTouch: "brand/apple-touch-icon.svg",
	maskable: "brand/app-icon-maskable.svg",
	appIcon: "brand/app-icon.svg",
	socialAvatar: "brand/social-avatar.svg",
	ogCard: "brand/og-card.svg",
	safariPinned: "brand/safari-pinned-tab.svg",
	webmanifest: "brand/site.webmanifest",
	deliveryManifest: "brand/generated/manifest.json",
	favicon16: "brand/generated/favicon-16.png",
	favicon32: "brand/generated/favicon-32.png",
	favicon48: "brand/generated/favicon-48.png",
	faviconIco: "brand/generated/favicon.ico",
	appleTouch180: "brand/generated/apple-touch-icon-180.png",
	appIcon192: "brand/generated/app-icon-192.png",
	appIcon512: "brand/generated/app-icon-512.png",
	appIconMaskable192: "brand/generated/app-icon-maskable-192.png",
	appIconMaskable512: "brand/generated/app-icon-maskable-512.png",
	socialAvatar512: "brand/generated/social-avatar-512.png",
	ogCard1200x630: "brand/generated/og-card-1200x630.png"
};
function ia({ className: e, title: n = "MoonWitness", ...r }) {
	return /* @__PURE__ */ x("svg", {
		viewBox: "0 0 128 128",
		role: "img",
		"aria-label": n,
		className: t("shrink-0", e),
		...r,
		children: /* @__PURE__ */ S("g", {
			fill: "none",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			children: [
				/* @__PURE__ */ x("circle", {
					cx: "64",
					cy: "64",
					r: "51",
					stroke: "var(--mw-text-primary)",
					strokeWidth: "3",
					opacity: ".92"
				}),
				/* @__PURE__ */ x("path", {
					d: "M62 14A50 50 0 1 0 62 114C42 103 30 85 30 64S42 25 62 14Z",
					fill: "var(--mw-text-primary)"
				}),
				/* @__PURE__ */ x("path", {
					d: "M25 64C38 46 52 38 64 38s26 8 39 26C90 82 76 90 64 90S38 82 25 64Z",
					stroke: "var(--mw-surface-page)",
					strokeWidth: "5"
				}),
				/* @__PURE__ */ x("circle", {
					cx: "64",
					cy: "64",
					r: "12",
					fill: "var(--mw-surface-page)"
				}),
				/* @__PURE__ */ x("path", {
					d: "M64 34l7 23 23 7-23 7-7 23-7-23-23-7 23-7Z",
					fill: "var(--mw-brand-crimson)"
				}),
				/* @__PURE__ */ x("path", {
					d: "M64 8v21M64 99v21M8 64h17M103 64h17",
					stroke: "var(--mw-text-primary)",
					strokeWidth: "2"
				})
			]
		})
	});
}
function aa({ compact: e = !1, ecosystem: n = !1, subtitle: r = a.tagline, className: i }) {
	return /* @__PURE__ */ S("span", {
		className: t("inline-flex items-center gap-3", i),
		children: [/* @__PURE__ */ x(ia, { className: e ? "size-8" : "size-10" }), e ? null : /* @__PURE__ */ S("span", {
			className: "min-w-0",
			children: [/* @__PURE__ */ S("span", {
				className: "mw-display block text-base font-black tracking-tight",
				children: [
					"MOON",
					/* @__PURE__ */ x("span", {
						className: "text-primary",
						children: "WITNESS"
					}),
					n ? /* @__PURE__ */ x("span", {
						className: "ml-2 text-muted-foreground",
						children: "× ROCKSOUL"
					}) : null
				]
			}), /* @__PURE__ */ x("span", {
				className: "mw-meta block truncate text-muted-foreground",
				children: r
			})]
		})]
	});
}
// src/foundation/brand.tsx
function oa({ className: e, title: n = "RockSoul", ...r }) {
	return /* @__PURE__ */ x(ia, {
		className: t(e),
		title: n,
		...r
	});
}
function sa({ compact: e = !1, subtitle: t, className: n }) {
	return /* @__PURE__ */ x(aa, {
		compact: e,
		ecosystem: !0,
		subtitle: t,
		className: n
	});
}
var ca = {
	schemaVersion: 2,
	rule: "Semantic domains are not repository identities. Visual consumers resolve qualified references through this canonical owner contract; identifier-kind rules provide graph semantics without consumer-side prefix hardcoding.",
	domains: [
		{
			domain: "STORY",
			label: "Story",
			repository: "rocksoul-mftl",
			prefix: "mftl:",
			resource: "case",
			nodeKind: "story",
			iconAssetId: "case",
			idKinds: {
				SOURCE: "source",
				CLAIM: "claim",
				EVIDENCE: "evidence",
				CAND: "story",
				MYTH: "story",
				ENTITY: "story"
			},
			defaultKind: "story"
		},
		{
			domain: "EVENT",
			label: "Event",
			repository: "rocksoul-legend",
			prefix: "legend:",
			resource: "event",
			nodeKind: "event",
			iconAssetId: "event",
			idKinds: {
				EVT: "event",
				PLC: "location",
				SRC: "source",
				CLM: "claim",
				EVD: "evidence",
				REL: "event",
				ART: "event"
			},
			defaultKind: "event"
		},
		{
			domain: "PERSON",
			label: "Person",
			repository: "rocksoul-superhero",
			prefix: "superhero:",
			resource: "person",
			nodeKind: "person",
			iconAssetId: "person",
			idKinds: {
				PER: "person",
				SRC: "source",
				CLM: "claim",
				EVD: "evidence",
				REL: "person"
			},
			defaultKind: "person"
		},
		{
			domain: "TEXT",
			label: "Text",
			repository: "rocksoul-rgbl",
			prefix: "rgbl:",
			resource: "rgbl",
			nodeKind: "text",
			iconAssetId: "rgbl",
			idKinds: {},
			defaultKind: "text"
		},
		{
			domain: "LAW",
			label: "Law",
			repository: "rocksoul-aws",
			prefix: "aws:",
			resource: "aws",
			nodeKind: "law",
			iconAssetId: "aws",
			idKinds: {},
			defaultKind: "law"
		},
		{
			domain: "PERSPECTIVE",
			label: "Perspective",
			repository: "rocksoul-jizz",
			prefix: "jizz:",
			resource: "perspective",
			nodeKind: "case",
			iconAssetId: "perspective",
			idKinds: {},
			defaultKind: "case"
		}
	],
	relationshipLayer: {
		domain: "RELATIONSHIP",
		label: "Relationship",
		repository: "rocksoul-correlation",
		prefix: "correlation:",
		resource: "correlation",
		nodeKind: "case",
		iconAssetId: "correlation",
		idKinds: {},
		defaultKind: "case"
	}
}, la = [...ca.domains, ca.relationshipLayer], M = Object.fromEntries(la.map((e) => [e.domain, {
	label: e.label,
	repository: e.repository,
	prefix: e.prefix,
	resource: e.resource,
	nodeKind: e.nodeKind,
	iconAssetId: e.iconAssetId,
	idKinds: e.idKinds,
	defaultKind: e.defaultKind
}])), ua = ca;
function da(e) {
	return M[e];
}
function eo(e) {
	return Object.prototype.hasOwnProperty.call(M, e) && e !== "RELATIONSHIP";
}
function to(e) {
	let t = Object.entries(M).find(([, t]) => e.startsWith(t.prefix));
	if (!t) return null;
	let [n, r] = t, i = e.slice(r.prefix.length);
	if (!i) return null;
	let a = i.split("-")[0]?.toUpperCase() ?? "";
	return {
		ref: e,
		domain: n,
		repository: r.repository,
		prefix: r.prefix,
		id: i,
		idPrefix: a,
		kind: r.idKinds[a] ?? r.defaultKind
	};
}
// src/contracts/ecosystem-links.ts
var no = "https://github.com", ro = "https://raw.githubusercontent.com", io = {
	assets: "rocksoul-assets",
	ui: "rocksoul-ui",
	web: "rocksoul-web",
	community: "rocksoul-community",
	platform: "rocksoul-platform",
	story: "rocksoul-mftl",
	event: "rocksoul-legend",
	person: "rocksoul-superhero",
	text: "rocksoul-rgbl",
	law: "rocksoul-aws",
	perspective: "rocksoul-jizz",
	relationship: "rocksoul-correlation"
}, ao = c.repository.split("/")[0];
function oo(e, t = {}) {
	let n = t.ref ?? "main", r = t.path ? t.path.replace(/^\/+/, "") : void 0;
	if (t.raw) return r ? `${ro}/${ao}/${e}/${n}/${r}` : `${ro}/${ao}/${e}/${n}`;
	let i = `${no}/${ao}/${e}`;
	return r ? `${i}/blob/${n}/${r}` : i;
}
function so(e) {
	return oo(io.assets, {
		ref: c.commit,
		path: e
	});
}
function co(e) {
	let t = e?.trim();
	if (!t) return null;
	try {
		let e = new URL(t);
		if (e.protocol === "http:" || e.protocol === "https:") return {
			source: t,
			kind: "external",
			href: e.toString()
		};
	} catch {}
	let n = t.match(/^(?:CASE|REVIEW)\/(MW-\d+)$/i);
	return n ? {
		source: t,
		kind: "case",
		href: so(`penpot/golden-cases/${n[1].toLowerCase()}/SCREEN-CONTRACT.md`)
	} : t.startsWith("COMMUNITY-") ? {
		source: t,
		kind: "community",
		href: oo(io.community, { path: "README.md" })
	} : {
		source: t,
		kind: "opaque"
	};
}
// src/contracts/interactions.tsx
var lo = de({});
function uo({ actions: e, children: t }) {
	return /* @__PURE__ */ x(lo.Provider, {
		value: e ?? {},
		children: t
	});
}
function N() {
	return et(lo);
}
// src/contracts/platform-admin.ts
var P = {
	schemaVersion: 1,
	surface: "platform",
	owner: "rocksoul-platform",
	visualSource: "rocksoul-assets",
	rule: "Platform owns product administration and IAM. Research workspace actions remain outside this surface.",
	navigation: [
		{
			id: "dashboard",
			label: "Dashboard",
			path: "/",
			group: "System",
			permission: "authenticated",
			screen: "28"
		},
		{
			id: "users",
			label: "Users & Roles",
			path: "/users",
			group: "Resource",
			permission: "iam:read",
			screen: "29"
		},
		{
			id: "authorization",
			label: "Authorization",
			path: "/authorization",
			group: "Resource",
			permission: "authorization:read",
			screen: "30"
		},
		{
			id: "moderation",
			label: "Moderation",
			path: "/moderation",
			group: "Resource",
			permission: "moderation:read",
			screen: "31"
		},
		{
			id: "service-status",
			label: "Service Status",
			path: "/service-status",
			group: "System",
			permission: "service:read",
			screen: "32"
		},
		{
			id: "audit",
			label: "Audit Log",
			path: "/audit",
			group: "System",
			permission: "audit:read",
			screen: "33"
		},
		{
			id: "settings",
			label: "Settings",
			path: "/settings",
			group: "Account",
			permission: "settings:read",
			screen: "34"
		},
		{
			id: "system-states",
			label: "System States",
			path: "/system-states",
			group: "System",
			permission: "service:read",
			screen: "35"
		}
	],
	commands: [
		{
			id: "invite-user",
			label: "Invite a platform user",
			path: "/users",
			shortcut: "U",
			permission: "iam:write"
		},
		{
			id: "review-moderation",
			label: "Review moderation queue",
			path: "/moderation",
			shortcut: "M",
			permission: "moderation:read"
		},
		{
			id: "inspect-service",
			label: "Inspect service status",
			path: "/service-status",
			shortcut: "H",
			permission: "service:read"
		}
	],
	roles: [
		{
			id: "admin",
			label: "Admin",
			description: "Platform-wide administration and configuration."
		},
		{
			id: "moderator",
			label: "Moderator",
			description: "Moderation authority without system configuration."
		},
		{
			id: "researcher",
			label: "Researcher",
			description: "Authenticated consumer of Platform-owned authorization context."
		}
	],
	capabilities: [
		{
			id: "iam.users.read",
			label: "Inspect platform users",
			admin: "allow",
			moderator: "allow",
			researcher: "read"
		},
		{
			id: "iam.users.write",
			label: "Manage user state",
			admin: "allow",
			moderator: "limited",
			researcher: "deny"
		},
		{
			id: "moderation.write",
			label: "Moderate submissions",
			admin: "allow",
			moderator: "allow",
			researcher: "deny"
		},
		{
			id: "settings.write",
			label: "Change system configuration",
			admin: "allow",
			moderator: "deny",
			researcher: "deny"
		},
		{
			id: "research.publish",
			label: "Publish research conclusion",
			admin: "deny",
			moderator: "deny",
			researcher: "deny"
		}
	],
	runtime: {
		source: "/api/platform/bootstrap",
		mutationMode: "server-authoritative",
		failClosed: !0,
		requiredResources: [
			"organization",
			"users",
			"roles",
			"moderation",
			"settings",
			"audit",
			"services"
		],
		unconfiguredState: "read-only"
	},
	serviceRegistry: [
		{
			id: "assets",
			label: "Visual source",
			repository: "rocksoul-assets",
			kind: "design"
		},
		{
			id: "ui",
			label: "UI implementation",
			repository: "rocksoul-ui",
			kind: "ui"
		},
		{
			id: "platform",
			label: "Admin application",
			repository: "rocksoul-platform",
			kind: "application"
		},
		{
			id: "iam-api",
			label: "IAM data plane",
			repository: null,
			kind: "backend"
		}
	],
	systemStates: [
		"loading",
		"empty",
		"error",
		"offline",
		"forbidden",
		"unconfigured"
	]
}, es = {
	dashboard: "28-platform-dashboard.svg",
	users: "29-platform-users.svg",
	authorization: "30-platform-authorization.svg",
	moderation: "31-platform-moderation.svg",
	"service-status": "32-platform-service-status.svg",
	audit: "33-platform-audit.svg",
	settings: "34-platform-settings.svg",
	"system-states": "35-platform-system-states.svg"
}, ts = {
	repository: "bjo163/rocksoul-assets",
	ref: "main",
	commit: "e978695a3dd92d952faaa0ff356980e9ad6438a2",
	manifest: "moonwitness/cinematic-web-hero/manifest.json",
	profileVersion: "1.0.0",
	sourceRelease: "1.3.1"
}, ns = `https://raw.githubusercontent.com/${ts.repository}/${ts.commit}`;
function F(e) {
	return `${ns}/${e.replace(/^\/+/, "")}`;
}
var rs = {
	desktop: F("moonwitness/cinematic-hero-pack/webp/hero-master-desktop.webp"),
	mobile: F("moonwitness/cinematic-hero-pack/webp/hero-master-mobile.webp"),
	moon: F("moonwitness/cinematic-hero-pack/webp/moon-photographic.webp"),
	grid: F("moonwitness/hero-backgrounds/svg/observatory-grid.svg"),
	grain: F("moonwitness/texture-material-pack/svg/lunar-grain.svg"),
	scanlines: F("moonwitness/texture-material-pack/svg/scanner-lines.svg"),
	archive: [
		F("moonwitness/hero-backgrounds/png/lunar-trace.png"),
		F("moonwitness/hero-backgrounds/png/archive-texture.png"),
		F("moonwitness/hero-backgrounds/png/evidence-constellation.png"),
		F("moonwitness/hero-backgrounds/png/correlation-web.png")
	]
}, is = {
	composition: "composite-photographic-master",
	desktopAspectRatio: "16:9",
	mobileAspectRatio: "3:4",
	headlineLines: ["WHERE MYTH", "FADES TO LEGEND"],
	semanticUi: "live-html-svg",
	reducedMotion: "static-by-default",
	evidenceGraphTextEquivalent: !0,
	correlationImpliesCausation: !1
}, as = de({});
function os({ adapter: e, children: t }) {
	return /* @__PURE__ */ x(as.Provider, {
		value: e ?? {},
		children: t
	});
}
function ss(e, t, n) {
	return t.startsWith("/") && !t.startsWith("//") && !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && (!n || n === "_self");
}
function I({ href: e, onClick: t, target: n, children: r, ...i }) {
	let a = et(as);
	return a.renderLink ? /* @__PURE__ */ x(b, { children: a.renderLink({
		href: e,
		onClick: t,
		target: n,
		children: r,
		...i
	}) }) : /* @__PURE__ */ x("a", {
		href: e,
		target: n,
		...i,
		onClick: (r) => {
			t?.(r), a.navigate && ss(r, e, n) && (r.preventDefault(), a.navigate(e));
		},
		children: r
	});
}
// src/components/feedback/status-badge.tsx
var cs = nt("inline-flex items-center rounded-full border font-mono font-semibold uppercase tracking-[0.08em]", {
	variants: {
		variant: {
			neutral: "border-border-strong bg-panel text-muted-foreground",
			supported: "border-success bg-panel text-success",
			verified: "border-verified bg-panel text-verified",
			contested: "border-primary bg-panel text-primary",
			partial: "border-warning bg-panel text-warning",
			unresolved: "border-unresolved bg-panel text-unresolved",
			restricted: "border-restricted bg-panel text-restricted",
			prohibited: "border-prohibited bg-panel text-prohibited",
			disputed: "border-primary bg-panel text-primary",
			info: "border-info bg-panel text-info"
		},
		size: {
			sm: "min-h-6 px-2.5 py-1 text-[10px]",
			md: "min-h-7 px-3 py-1 text-[11px]"
		}
	},
	defaultVariants: {
		variant: "neutral",
		size: "sm"
	}
});
function L({ className: e, variant: n, size: r, ...i }) {
	return /* @__PURE__ */ x(rt, {
		variant: "outline",
		className: t(cs({
			variant: n,
			size: r
		}), e),
		...i
	});
}
// src/components/community-participation.tsx
var ls = [
	"source-linked",
	"discussion-thread",
	"proposal-review",
	"identity-bridge",
	"saved-case",
	"notification",
	"moderation-history",
	"attributed-reply"
];
function us({ asset: e, alt: t, ...n }) {
	return /* @__PURE__ */ x(ae, {
		pack: "community-participation",
		assetId: e,
		alt: t,
		...n
	});
}
function ds({ source: e, className: t }) {
	let n = co(e);
	return n ? n.href ? /* @__PURE__ */ S("a", {
		className: t,
		href: n.href,
		target: "_blank",
		rel: "noreferrer",
		children: [
			n.source,
			" ",
			/* @__PURE__ */ x("span", {
				"aria-hidden": "true",
				children: "↗"
			})
		]
	}) : /* @__PURE__ */ x("code", {
		className: t,
		children: n.source
	}) : /* @__PURE__ */ x("span", {
		className: t,
		children: "No source attached"
	});
}
// src/components/runtime-motion.tsx
var ec = [
	"pulse-alert",
	"evidence-linked",
	"case-resolved",
	"ai-orbit",
	"loading-trace",
	"notification-in",
	"drawer-open",
	"sync-spin",
	"focus-ring",
	"upload-rise",
	"graph-connect",
	"backend-reconnect"
], tc = "/assets/runtime-motion-pack";
function nc(e, t, n = tc) {
	let r = n.replace(/\/+$/, "");
	return t === "apng" ? `${r}/png/${e}.png` : t === "lottie" ? `${r}/lottie/${e}.json` : `${r}/${t}/${e}.${t}`;
}
function rc() {
	let [e, t] = T(!1);
	return C(() => {
		if (typeof window > "u" || !window.matchMedia) return;
		let e = window.matchMedia("(prefers-reduced-motion: reduce)"), n = () => t(e.matches);
		return n(), e.addEventListener?.("change", n), () => e.removeEventListener?.("change", n);
	}, []), e;
}
function ic({ id: e, format: t = "webm", alt: n, baseUrl: r = tc, className: i, reducedMotionFallback: a, ...o }) {
	let s = rc(), [c, l] = T(!1);
	if (s) return /* @__PURE__ */ x("span", {
		className: i,
		role: "img",
		"aria-label": n,
		"data-reduced-motion": "true",
		...o,
		children: a ?? /* @__PURE__ */ x("span", {
			className: "mw-meta text-muted-foreground",
			children: n
		})
	});
	let u = nc(e, t, r), d = nc(e, "svg", tc);
	return t === "webm" ? c ? /* @__PURE__ */ x(f, {
		className: i,
		src: d,
		alt: n,
		...o
	}) : /* @__PURE__ */ x("video", {
		className: i,
		src: u,
		"aria-label": n,
		autoPlay: !0,
		loop: !0,
		muted: !0,
		playsInline: !0,
		onError: () => l(!0),
		...o
	}) : /* @__PURE__ */ x(f, {
		className: i,
		src: u,
		fallbackSrc: d,
		alt: n,
		...o
	});
}
// src/components/cinematic-web-hero.tsx
var ac = [
	{
		id: "STORY",
		marker: "▤"
	},
	{
		id: "EVENT",
		marker: "✦"
	},
	{
		id: "PERSON",
		marker: "♙"
	},
	{
		id: "RGBL",
		marker: "↗"
	}
];
function oc(e) {
	let t = e.indexOf("/moonwitness/");
	return t >= 0 ? `/assets${e.slice(t)}` : void 0;
}
function sc({ assets: e = rs, eyebrow: t = /* @__PURE__ */ S(b, { children: [
	"REAL STORIES.",
	/* @__PURE__ */ x("br", {}),
	"PERSISTENT TRACES.",
	/* @__PURE__ */ x("br", {}),
	"A WIDER TOMORROW."
] }), title: n = ["WHERE MYTH", "FADES TO LEGEND"], intro: r = /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ S("p", { children: [
	"Some stories sound impossible.",
	/* @__PURE__ */ x("br", {}),
	"Some sound way too familiar.",
	/* @__PURE__ */ x("br", {}),
	"The weird part? Sometimes the traces keep coming back."
] }), /* @__PURE__ */ S("p", { children: [
	"MoonWitness follows what remains.",
	/* @__PURE__ */ x("br", {}),
	"No hype. No forced conclusion.",
	/* @__PURE__ */ x("br", {}),
	"Just records, connections, and whatever survives the cross-check."
] })] }), action: i = /* @__PURE__ */ S("a", {
	className: "mw-cinematic-web-hero__cta",
	href: "#case",
	children: ["ENTER THE CASE ", /* @__PURE__ */ x("span", {
		"aria-hidden": "true",
		children: "→"
	})]
}), caseIndex: a = /* @__PURE__ */ x(b, { children: "MW / ARCHIVE / CASE 0001 — ∞" }), evidence: o = ac, archive: s, coordinates: c = ["35.6762° N", "139.6503° E"], witnessCaption: l = /* @__PURE__ */ S(b, { children: [
	"ROCKSOUL —",
	/* @__PURE__ */ x("br", {}),
	"THE WITNESS IN MOTION"
] }), footerCenter: u = /* @__PURE__ */ x(b, { children: "CATALOGING THE UNEXPLAINED SINCE NOW" }), footerRight: d = /* @__PURE__ */ x(b, { children: "A MORE CURIOUS TOMORROW" }), footerMark: p = /* @__PURE__ */ x("b", {
	"aria-hidden": "true",
	children: "◕◕◯"
}), id: m, archiveId: h, className: g = "" }) {
	let _ = `${w()}-cinematic-title`, v = s ?? [
		{
			label: "TRACES DON'T LIE.",
			code: "KODAK 400TX",
			src: e.archive[0]
		},
		{
			label: "STILL HERE.",
			code: "36 / 36A",
			src: e.archive[1]
		},
		{
			label: "PEOPLE. PLACES. PATTERNS.",
			code: "SOURCE / 04",
			src: e.archive[2]
		},
		{
			label: "A CLEARER TOMORROW.",
			code: "CORR / 11",
			src: e.archive[3]
		}
	], y = {
		"--mw-hero-grid": `url("${e.grid}")`,
		"--mw-hero-grain": `url("${e.grain}")`,
		"--mw-hero-scanlines": `url("${e.scanlines}")`
	};
	return /* @__PURE__ */ S("section", {
		id: m,
		className: `mw-cinematic-web-hero ${g}`.trim(),
		style: y,
		"aria-labelledby": _,
		children: [
			/* @__PURE__ */ S("picture", {
				className: "mw-cinematic-web-hero__master",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ x("source", {
					media: "(max-width: 700px)",
					srcSet: e.mobile
				}), /* @__PURE__ */ x(f, {
					src: e.desktop,
					fallbackSrc: oc(e.desktop),
					alt: "",
					width: 2880,
					height: 1620,
					loading: "eager",
					decoding: "async",
					fetchPriority: "high"
				})]
			}),
			/* @__PURE__ */ x("div", {
				className: "mw-cinematic-web-hero__grid",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ x("div", {
				className: "mw-cinematic-web-hero__texture",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ S("div", {
				className: "mw-cinematic-web-hero__content",
				children: [
					/* @__PURE__ */ S("div", {
						className: "mw-cinematic-web-hero__eyebrow",
						children: [/* @__PURE__ */ x("i", { "aria-hidden": "true" }), t]
					}),
					/* @__PURE__ */ S("h1", {
						id: _,
						children: [/* @__PURE__ */ x("span", { children: n[0] }), /* @__PURE__ */ x("span", { children: n[1] })]
					}),
					/* @__PURE__ */ x("div", {
						className: "mw-cinematic-web-hero__intro",
						children: r
					}),
					/* @__PURE__ */ S("div", {
						className: "mw-cinematic-web-hero__actions",
						children: [i, /* @__PURE__ */ x("span", {
							className: "mw-cinematic-web-hero__case-index",
							children: a
						})]
					})
				]
			}),
			/* @__PURE__ */ S("div", {
				className: "mw-cinematic-web-hero__evidence",
				role: "group",
				"aria-label": "Cross-domain evidence map",
				children: [
					/* @__PURE__ */ S("span", {
						className: "mw-cinematic-web-hero__note mw-cinematic-web-hero__note--sky",
						children: [
							"SAME SKY.",
							/* @__PURE__ */ x("br", {}),
							"DIFFERENT QUESTIONS."
						]
					}),
					/* @__PURE__ */ S("svg", {
						viewBox: "0 0 360 360",
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ x("path", { d: "M180 44 315 180 180 316 44 180Z" }),
							/* @__PURE__ */ x("path", { d: "M180 44V316M44 180H315" }),
							/* @__PURE__ */ x("circle", {
								cx: "180",
								cy: "180",
								r: "3"
							})
						]
					}),
					o.map((e, t) => /* @__PURE__ */ S("span", {
						className: `mw-cinematic-web-hero__node mw-cinematic-web-hero__node--${t + 1}`,
						children: [/* @__PURE__ */ x("b", {
							"aria-hidden": "true",
							children: e.marker
						}), e.id]
					}, e.id)),
					/* @__PURE__ */ x("span", {
						className: "sr-only",
						children: "Evidence graph connects STORY, EVENT, PERSON, and RGBL for investigation. A visible connection is not a claim of causation."
					}),
					/* @__PURE__ */ S("span", {
						className: "mw-cinematic-web-hero__note mw-cinematic-web-hero__note--trace",
						children: [
							"TRACES CONNECT.",
							/* @__PURE__ */ x("br", {}),
							"PEOPLE. PLACES.",
							/* @__PURE__ */ x("br", {}),
							"PATTERNS REPEAT."
						]
					})
				]
			}),
			/* @__PURE__ */ S("aside", {
				className: "mw-cinematic-web-hero__witness",
				children: [
					/* @__PURE__ */ x("i", { "aria-hidden": "true" }),
					/* @__PURE__ */ x("strong", { children: l }),
					/* @__PURE__ */ x("hr", {}),
					"SOMEWHERE",
					/* @__PURE__ */ x("br", {}),
					"BETWEEN HERE",
					/* @__PURE__ */ x("br", {}),
					"AND ELSEWHERE."
				]
			}),
			/* @__PURE__ */ S("aside", {
				className: "mw-cinematic-web-hero__coordinates",
				children: [
					c[0],
					/* @__PURE__ */ x("br", {}),
					c[1],
					/* @__PURE__ */ x("hr", {}),
					"SAME PLANET.",
					/* @__PURE__ */ x("br", {}),
					"MORE TO SEE."
				]
			}),
			/* @__PURE__ */ x("div", {
				id: h,
				className: "mw-cinematic-web-hero__archive",
				"aria-label": "Archive contact sheet",
				tabIndex: 0,
				children: v.map((e) => /* @__PURE__ */ S("figure", { children: [
					/* @__PURE__ */ x(f, {
						src: e.src,
						fallbackSrc: oc(e.src),
						alt: "",
						"aria-hidden": "true",
						loading: "lazy"
					}),
					/* @__PURE__ */ x("figcaption", { children: e.label }),
					/* @__PURE__ */ x("small", { children: e.code })
				] }, e.code))
			}),
			/* @__PURE__ */ S("footer", {
				className: "mw-cinematic-web-hero__footer",
				children: [
					/* @__PURE__ */ S("span", { children: [/* @__PURE__ */ x("i", { "aria-hidden": "true" }), "01 / INDEPENDENT OBSERVATORY"] }),
					/* @__PURE__ */ x("span", { children: u }),
					/* @__PURE__ */ S("span", { children: [
						d,
						" ",
						p
					] })
				]
			})
		]
	});
}
// src/components/asset-explorer.tsx
var cc = {
	Core: [
		"product-icons",
		"dashboard",
		"data-viz",
		"hero-backgrounds",
		"state-illustrations",
		"motion",
		"sfx",
		"graph-vector",
		"badge-status",
		"source-file"
	],
	Investigation: [
		"geospatial",
		"evidence-media",
		"correlation-semantics",
		"privacy-redaction",
		"evidence-integrity",
		"export-seal",
		"jurisdiction-locale"
	],
	Workflow: [
		"kanban-workflow",
		"calendar-temporal",
		"chat-collaboration",
		"ai-workspace",
		"authorization-security",
		"data-grid",
		"form-controls",
		"command-keyboard",
		"community-participation"
	],
	Identity: [
		"persona-avatar",
		"rocksoul-character",
		"theme-accessibility",
		"cursor-interaction"
	],
	Media: [
		"social-campaign",
		"platform-delivery",
		"onboarding",
		"document-report",
		"notification",
		"editorial",
		"cinematic-hero",
		"texture-material",
		"device-mockup"
	],
	System: [
		"architecture-diagram",
		"runtime-motion",
		"developer-distribution"
	]
};
function lc(e) {
	return Object.entries(cc).find(([, t]) => t.includes(e))?.[0] ?? "System";
}
function uc(e) {
	return e.replaceAll("-", " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function dc({ baseUrl: e = g, initialCategory: t = "All", limit: n, compact: r = !1 }) {
	let [i, a] = T(t), [o, s] = T(""), [c, l] = T(null), [u, p] = T(""), [m, _] = T(r ? "compact" : "grid"), v = tt(() => {
		let e = o.trim().toLowerCase(), t = Object.entries(se.packs).filter(([t, n]) => i !== "All" && lc(t) !== i ? !1 : !e || [
			t,
			lc(t),
			...Object.keys(n.svg ?? {}),
			...Object.keys(n.png ?? {})
		].join(" ").toLowerCase().includes(e));
		return typeof n == "number" ? t.slice(0, n) : t;
	}, [
		i,
		n,
		o
	]), y = c ? se.packs[c] : null, ee = y ? Object.entries(y.svg ?? {}).filter(([e]) => e.toLowerCase().includes(u.trim().toLowerCase())) : [];
	return /* @__PURE__ */ S("section", {
		"aria-label": "MoonWitness asset explorer",
		children: [
			/* @__PURE__ */ S("div", {
				className: "flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ S("p", {
					className: "mw-eyebrow text-primary",
					children: ["Asset explorer / v", se.version]
				}), /* @__PURE__ */ S("h2", {
					className: "mt-2 text-2xl font-bold",
					children: [
						h.packCount,
						" packs / ",
						h.canonicalAssetCount,
						" canonical assets"
					]
				})] }), /* @__PURE__ */ S("div", {
					className: "flex gap-2",
					"aria-label": "Asset explorer view",
					children: [/* @__PURE__ */ x(E, {
						variant: m === "grid" ? "default" : "secondary",
						onClick: () => _("grid"),
						children: "Grid"
					}), /* @__PURE__ */ x(E, {
						variant: m === "compact" ? "default" : "secondary",
						onClick: () => _("compact"),
						children: "Compact"
					})]
				})]
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-5 grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto]",
				children: [/* @__PURE__ */ S("label", {
					className: "grid gap-2 text-sm font-medium",
					children: [/* @__PURE__ */ x("span", {
						className: "sr-only",
						children: "Search asset packs"
					}), /* @__PURE__ */ x(D, {
						value: o,
						onChange: (e) => s(e.target.value),
						placeholder: "Search packs or asset names…",
						className: "min-h-11 border border-border bg-card px-3 text-foreground outline-none focus:border-primary"
					})]
				}), /* @__PURE__ */ x("div", {
					className: "flex flex-wrap gap-2",
					"aria-label": "Asset categories",
					children: ["All", ...Object.keys(cc)].map((e) => /* @__PURE__ */ x(E, {
						type: "button",
						onClick: () => a(e),
						"aria-pressed": i === e,
						className: `min-h-11 border px-3 text-xs font-bold uppercase tracking-wide ${i === e ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground hover:text-foreground"}`,
						children: e
					}, e))
				})]
			}),
			/* @__PURE__ */ S("p", {
				className: "mw-meta mt-4 text-muted-foreground",
				children: [v.length, " pack families shown"]
			}),
			/* @__PURE__ */ x("div", {
				className: `mt-4 grid gap-3 ${m === "grid" ? "sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"}`,
				children: v.map(([t, n]) => {
					let r = Object.entries(n.svg ?? {}).slice(0, m === "grid" ? 3 : 1);
					return /* @__PURE__ */ S(E, {
						type: "button",
						onClick: () => {
							l(t), p("");
						},
						className: `border border-border bg-card text-left transition hover:border-border-strong focus-visible:outline-2 focus-visible:outline-primary ${m === "grid" ? "p-4" : "grid min-h-20 grid-cols-[88px_1fr_auto] items-center gap-4 p-3"}`,
						children: [
							/* @__PURE__ */ x("span", {
								className: `flex items-center justify-center overflow-hidden bg-panel ${m === "grid" ? "min-h-36" : "h-14"}`,
								children: r.length ? r.map(([n]) => {
									let r = d(t, n, { baseUrl: e }), i = d(t, n, { baseUrl: "/assets" });
									return r ? /* @__PURE__ */ x(f, {
										src: r,
										fallbackSrc: i,
										alt: "",
										loading: "lazy",
										className: "max-h-24 max-w-[30%] object-contain"
									}, n) : null;
								}) : /* @__PURE__ */ x("span", {
									className: "mw-meta text-muted-foreground",
									children: t === "sfx" ? "∿" : "{ }"
								})
							}),
							/* @__PURE__ */ S("span", {
								className: m === "grid" ? "mt-4 block" : "",
								children: [/* @__PURE__ */ x("span", {
									className: "mw-meta text-primary",
									children: lc(t)
								}), /* @__PURE__ */ x("strong", {
									className: "mt-1 block text-base",
									children: uc(t)
								})]
							}),
							/* @__PURE__ */ x("span", {
								className: "mw-meta text-muted-foreground",
								children: n.count
							})
						]
					}, t);
				})
			}),
			v.length === 0 ? /* @__PURE__ */ S("div", {
				className: "mt-5 border border-dashed border-border p-8 text-center",
				children: [/* @__PURE__ */ x("strong", { children: "No asset packs found." }), /* @__PURE__ */ x("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Clear the search or choose another category."
				})]
			}) : null,
			/* @__PURE__ */ x(it, {
				open: !!c,
				onOpenChange: (e) => {
					e || l(null);
				},
				children: /* @__PURE__ */ S(at, {
					className: "bg-card p-0 text-foreground sm:max-w-[960px]",
					"aria-describedby": void 0,
					children: [/* @__PURE__ */ x(ct, {
						className: "border-b border-border p-4",
						children: /* @__PURE__ */ x(lt, { children: c ? uc(c) : "Asset pack" })
					}), /* @__PURE__ */ x("div", {
						className: "p-5",
						children: c && y ? /* @__PURE__ */ S("div", { children: [
							/* @__PURE__ */ S("div", {
								className: "flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4",
								children: [/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ S("p", {
									className: "mw-meta text-primary",
									children: [
										lc(c),
										" / ",
										y.count,
										" canonical assets"
									]
								}), /* @__PURE__ */ x("p", {
									className: "mt-1 font-mono text-xs text-muted-foreground",
									children: y.manifest
								})] }), /* @__PURE__ */ x("a", {
									href: `${e.replace(/\/+$/, "")}/${y.manifest}`,
									target: "_blank",
									rel: "noreferrer",
									className: "inline-flex min-h-11 items-center border border-border px-3 text-xs font-bold uppercase hover:border-primary",
									children: "Open manifest ↗"
								})]
							}),
							/* @__PURE__ */ S("label", {
								className: "mt-4 grid gap-2",
								children: [/* @__PURE__ */ x("span", {
									className: "mw-meta text-muted-foreground",
									children: "Filter assets"
								}), /* @__PURE__ */ x(D, {
									value: u,
									onChange: (e) => p(e.target.value),
									placeholder: "Search inside this pack…",
									className: "min-h-11 border border-border bg-background px-3 text-foreground outline-none focus:border-primary"
								})]
							}),
							/* @__PURE__ */ S("div", {
								className: "mt-4 max-h-[55vh] overflow-auto border border-border",
								children: [ee.map(([t, n]) => {
									let r = d(c, t, { baseUrl: e }), i = d(c, t, { baseUrl: "/assets" });
									return /* @__PURE__ */ S("div", {
										className: "grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-3 border-b border-border p-3 last:border-b-0",
										children: [
											/* @__PURE__ */ x("span", {
												className: "flex h-12 items-center justify-center bg-panel",
												children: r ? /* @__PURE__ */ x(f, {
													src: r,
													fallbackSrc: i,
													alt: "",
													loading: "lazy",
													className: "max-h-10 max-w-10"
												}) : null
											}),
											/* @__PURE__ */ S("span", {
												className: "min-w-0",
												children: [/* @__PURE__ */ x("strong", {
													className: "block text-sm",
													children: uc(t)
												}), /* @__PURE__ */ x("span", {
													className: "block truncate font-mono text-[10px] text-muted-foreground",
													children: n
												})]
											}),
											/* @__PURE__ */ S("div", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ x(E, {
													type: "button",
													className: "min-h-11 border border-border px-3 text-xs font-bold",
													onClick: () => void navigator.clipboard?.writeText(n),
													children: "Copy"
												}), r ? /* @__PURE__ */ x("a", {
													className: "grid min-h-11 place-items-center border border-border px-3 text-xs font-bold",
													href: r,
													target: "_blank",
													rel: "noreferrer",
													children: "Open ↗"
												}) : null]
											})
										]
									}, t);
								}), ee.length === 0 ? /* @__PURE__ */ x("p", {
									className: "p-5 text-sm text-muted-foreground",
									children: "No SVG assets match this filter."
								}) : null]
							})
						] }) : null
					})]
				})
			})
		]
	});
}
// src/components/patterns/surface-primitives.tsx
function el({ label: e, options: t, ...n }) {
	return /* @__PURE__ */ S("label", {
		className: "grid gap-2 text-sm font-medium",
		children: [e ? /* @__PURE__ */ x("span", { children: e }) : null, /* @__PURE__ */ x(cn, {
			...n,
			children: t.map((e) => /* @__PURE__ */ x("option", {
				value: e.value,
				children: e.label
			}, e.value))
		})]
	});
}
function R({ variant: e = "default", ...t }) {
	return /* @__PURE__ */ x(E, {
		variant: e === "danger" ? "destructive" : e === "primary" ? "default" : e,
		...t
	});
}
function tl({ label: e, variant: t, size: n, ...r }) {
	return /* @__PURE__ */ S("label", {
		className: "grid gap-2 text-sm font-medium",
		children: [e ? /* @__PURE__ */ x("span", { children: e }) : null, /* @__PURE__ */ x(D, { ...r })]
	});
}
function nl({ label: e, characterCount: t, ...n }) {
	return /* @__PURE__ */ S("label", {
		className: "grid gap-2 text-sm font-medium",
		children: [e ? /* @__PURE__ */ x("span", { children: e }) : null, /* @__PURE__ */ x(ut, { ...n })]
	});
}
function z({ label: e, size: t = "md" }) {
	let n = e ? e.split(/\s+/).map((e) => e[0]).join("").slice(0, 2).toUpperCase() : "?";
	return /* @__PURE__ */ S(dt, {
		size: t === "xs" || t === "sm" ? "sm" : t === "lg" ? "lg" : "default",
		"aria-label": e ?? "Anonymous",
		children: [/* @__PURE__ */ x(tn, { alt: "" }), /* @__PURE__ */ x(en, { children: n })]
	});
}
function rl({ open: e, title: n, children: r, onClose: i, size: a = "md", actions: o }) {
	return /* @__PURE__ */ x(it, {
		open: e,
		onOpenChange: (e) => {
			e || i();
		},
		children: /* @__PURE__ */ S(at, {
			"aria-describedby": void 0,
			className: t("bg-card p-0 text-foreground", a === "sm" ? "sm:max-w-[420px]" : a === "lg" ? "sm:max-w-[960px]" : "sm:max-w-[640px]"),
			children: [
				/* @__PURE__ */ x(ct, {
					className: "border-b border-border p-4",
					children: /* @__PURE__ */ x(lt, { children: n })
				}),
				/* @__PURE__ */ x("div", {
					className: "p-5",
					children: r
				}),
				o ? /* @__PURE__ */ x(st, {
					className: "border-t border-border p-4",
					children: o
				}) : null
			]
		})
	});
}
function il({ open: e, title: t, children: n, onClose: r, position: i = "right", footer: a }) {
	return /* @__PURE__ */ x(nn, {
		open: e,
		onOpenChange: (e) => {
			e || r();
		},
		children: /* @__PURE__ */ S(rn, {
			side: i,
			"aria-describedby": void 0,
			className: "bg-card text-foreground",
			children: [
				/* @__PURE__ */ x(on, {
					className: "border-b border-border",
					children: /* @__PURE__ */ x(sn, { children: t })
				}),
				/* @__PURE__ */ x("div", {
					className: "overflow-auto p-4",
					children: n
				}),
				a ? /* @__PURE__ */ x(an, {
					className: "border-t border-border",
					children: a
				}) : null
			]
		})
	});
}
// src/components/theme-toggle.tsx
var al = [
	"system",
	"dark",
	"light"
];
function ol(e) {
	return e === "light" || e === "dark" ? e : window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}
function sl(e) {
	let t = ol(e), n = document.documentElement;
	n.dataset.themePreference = e, n.dataset.theme = t, n.dataset.effectiveTheme = t, n.classList.toggle("light", t === "light");
}
function cl() {
	try {
		let e = window.localStorage?.getItem("mw-theme");
		return e === "light" || e === "dark" || e === "system" ? e : "system";
	} catch {
		return "system";
	}
}
function B() {
	let [e, t] = T(cl), [n, r] = T(() => ol(cl()));
	C(() => {
		let t = window.matchMedia("(prefers-color-scheme: light)"), n = () => {
			sl(e), r(ol(e));
		};
		return n(), t.addEventListener("change", n), () => t.removeEventListener("change", n);
	}, [e]);
	let i = al[(al.indexOf(e) + 1) % al.length];
	return /* @__PURE__ */ x(E, {
		type: "button",
		className: "inline-flex min-h-11 min-w-11 items-center justify-center rounded-[16px] border border-border bg-background px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:bg-muted",
		"aria-label": `Theme ${e}, currently ${n}. Switch to ${i}.`,
		title: `Theme: ${e} · effective: ${n}`,
		onClick: () => {
			t(i);
			try {
				window.localStorage?.setItem("mw-theme", i);
			} catch {}
		},
		children: e
	});
}
// src/components/application-shell.tsx
function ll({ label: e, children: t, ...n }) {
	return /* @__PURE__ */ x(E, {
		variant: "ghost",
		size: "icon",
		"aria-label": e,
		title: e,
		...n,
		children: t
	});
}
var ul = {
	dashboard: "What changed, what needs attention, and what can wait.",
	cases: "Investigative case review.",
	kanban: "Move work, not evidence.",
	calendar: "Reviews, releases, and research checkpoints.",
	chat: "Case conversations and review context.",
	ai: "Ask across records while keeping citations visible.",
	resources: "AutoMenu resource descriptors and permissions.",
	profile: "Profile identity and preferences.",
	settings: "Appearance, notifications, security, and integrations."
}, dl = {
	dashboard: "D",
	cases: "C",
	kanban: "K",
	calendar: "A",
	chat: "H",
	ai: "I",
	resources: "R",
	profile: "P",
	settings: "S"
}, eu = {
	system: "System",
	resource: "Resource",
	workspace: "Workspace",
	account: "Account"
}, V = i.map((e) => ({
	id: e.id,
	label: e.label,
	href: e.path,
	group: eu[e.kind],
	description: ul[e.id],
	shortcut: dl[e.id],
	resource: "resource" in e ? e.resource : void 0,
	requiredPermission: e.permission
})), tu = o, H = [
	"authenticated",
	"case:read",
	"review:read",
	"community:read",
	"ai:use",
	"resource:read"
];
function nu(e, t) {
	return t.includes(e.requiredPermission);
}
function ru({ items: e }) {
	return /* @__PURE__ */ x("nav", {
		"aria-label": "Breadcrumb",
		children: /* @__PURE__ */ x("ol", {
			className: "flex min-w-0 flex-wrap items-center gap-2",
			children: e.map((e, t) => /* @__PURE__ */ S("li", {
				className: "flex min-w-0 items-center gap-2",
				children: [t > 0 ? /* @__PURE__ */ x("span", {
					className: "mw-meta text-muted-foreground",
					"aria-hidden": "true",
					children: "/"
				}) : null, e.href ? /* @__PURE__ */ x(I, {
					href: e.href,
					className: "mw-link mw-meta min-h-0 truncate font-bold! tracking-normal! text-muted-foreground hover:text-foreground",
					children: e.label
				}) : /* @__PURE__ */ x("span", {
					className: "mw-meta truncate font-bold! tracking-normal!",
					children: e.label
				})]
			}, `${e.label}-${t}`))
		})
	});
}
function iu({ state: e, label: t = "Backend" }) {
	return /* @__PURE__ */ S(L, {
		variant: e === "online" ? "supported" : e === "degraded" ? "partial" : "contested",
		children: [
			t,
			": ",
			e
		]
	});
}
function au({ resources: e = V, activeId: n, compact: r = !1, permissions: i = H, onNavigate: a }) {
	let o = e.filter((e) => nu(e, i));
	return /* @__PURE__ */ x("nav", {
		"aria-label": "Resource navigation",
		"data-mode": "AutoMenu",
		children: /* @__PURE__ */ x("div", {
			className: "grid gap-1 p-2",
			children: o.map((e) => /* @__PURE__ */ S(I, {
				href: e.href,
				title: r ? `${e.label} — ${e.description}` : void 0,
				"aria-current": e.id === n ? "page" : void 0,
				onClick: a,
				className: t("mw-link min-h-9 w-full rounded-lg no-underline", r ? "justify-center px-2" : "justify-center px-2 lg:justify-start lg:px-3", e.id === n ? "bg-card font-bold text-foreground" : "text-muted-foreground hover:bg-card hover:text-foreground"),
				children: [/* @__PURE__ */ x("span", {
					className: t("mr-2 size-2 rounded-full", e.id === n ? "bg-primary" : "bg-unresolved"),
					"aria-hidden": "true"
				}), r ? /* @__PURE__ */ x("span", {
					className: "mw-meta font-black! tracking-normal!",
					children: e.label.slice(0, 2)
				}) : /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ x("span", {
					className: "mw-meta font-black! tracking-normal! lg:hidden",
					children: e.label.slice(0, 2)
				}), /* @__PURE__ */ x("span", {
					className: "hidden text-sm lg:inline",
					children: e.label
				})] })]
			}, e.id))
		})
	});
}
function ou({ open: e, onClose: n, notifications: r, onMarkAllRead: i }) {
	let a = N(), o = i ?? a.onMarkAllNotificationsRead;
	return /* @__PURE__ */ S(il, {
		open: e,
		title: "Notifications",
		onClose: n,
		position: "right",
		footer: /* @__PURE__ */ x(E, {
			variant: "secondary",
			onClick: n,
			children: "Close"
		}),
		children: [/* @__PURE__ */ S("div", {
			className: "flex items-center justify-between border-b border-border px-4 py-3",
			children: [/* @__PURE__ */ S("p", {
				className: "mw-meta text-muted-foreground",
				children: [r.filter((e) => e.state === "unread").length, " unread"]
			}), /* @__PURE__ */ x(E, {
				type: "button",
				className: "mw-link mw-meta min-h-0 font-bold! tracking-normal! text-primary",
				onClick: () => void o?.(),
				children: "Mark all read"
			})]
		}), /* @__PURE__ */ S("div", {
			className: "grid",
			"data-state": r.length ? "unread" : "empty",
			children: [r.length ? r.map((e) => /* @__PURE__ */ S("article", {
				className: t("border-b border-border p-4", e.state === "unread" && "bg-panel"),
				children: [
					/* @__PURE__ */ S("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ x("strong", {
							className: "text-sm",
							children: e.title
						}), /* @__PURE__ */ x(L, {
							variant: e.state === "unread" ? "info" : "neutral",
							children: e.variant
						})]
					}),
					/* @__PURE__ */ x("p", {
						className: "mt-2 text-xs leading-5 text-muted-foreground",
						children: e.body
					}),
					/* @__PURE__ */ x("p", {
						className: "mw-meta mt-3 text-muted-foreground",
						children: e.state
					})
				]
			}, e.id)) : /* @__PURE__ */ S("div", {
				className: "p-6",
				children: [/* @__PURE__ */ x("p", {
					className: "mw-eyebrow text-muted-foreground",
					children: "No notifications"
				}), /* @__PURE__ */ x("p", {
					className: "mt-3 text-sm",
					children: "Nothing needs your attention."
				})]
			}), r.length ? /* @__PURE__ */ S("article", {
				className: "border-b border-border p-4",
				children: [/* @__PURE__ */ x("p", {
					className: "mw-meta text-success",
					children: "System"
				}), /* @__PURE__ */ x("p", {
					className: "mt-2 text-xs leading-5",
					children: "All repositories synchronized."
				})]
			}) : null]
		})]
	});
}
function su({ name: e, role: t }) {
	let n = N();
	return /* @__PURE__ */ S("details", {
		className: "relative",
		children: [/* @__PURE__ */ S("summary", {
			className: "mw-touch flex cursor-pointer list-none items-center gap-2 rounded-full border border-border bg-background px-2",
			children: [/* @__PURE__ */ x(z, {
				label: e,
				size: "sm"
			}), /* @__PURE__ */ S("span", {
				className: "hidden text-left xl:block",
				children: [/* @__PURE__ */ x("span", {
					className: "block text-xs font-bold",
					children: e
				}), /* @__PURE__ */ x("span", {
					className: "mw-meta block text-muted-foreground",
					children: t
				})]
			})]
		}), /* @__PURE__ */ S("div", {
			className: "absolute right-0 top-full z-40 mt-2 w-56 border border-border bg-card p-2 shadow-lg",
			children: [
				/* @__PURE__ */ x(I, {
					href: "/profile",
					className: "mw-link w-full px-3 text-sm",
					children: "Profile"
				}),
				/* @__PURE__ */ x(I, {
					href: "/settings",
					className: "mw-link w-full px-3 text-sm",
					children: "Settings"
				}),
				/* @__PURE__ */ x(E, {
					type: "button",
					className: "mw-link w-full px-3 text-left text-sm text-primary",
					onClick: () => void n.onSignOut?.(),
					children: "Sign out"
				})
			]
		})]
	});
}
var cu = [
	{
		label: "Open case by ID",
		shortcut: "C",
		href: "/cases"
	},
	{
		label: "Create review task",
		shortcut: "R",
		href: "/work/kanban"
	},
	{
		label: "Ask AI Workspace",
		shortcut: "A",
		href: "/ai"
	}
];
function lu({ open: e, onClose: t, resources: n = V, permissions: r = H, quickActions: i = cu }) {
	let [a, o] = T(""), s = tt(() => {
		let e = a.trim().toLowerCase();
		return n.filter((t) => nu(t, r) && (!e || `${t.label} ${t.description}`.toLowerCase().includes(e)));
	}, [
		r,
		a,
		n
	]);
	return /* @__PURE__ */ S(rl, {
		open: e,
		title: "Command palette / ⌘K",
		onClose: t,
		size: "lg",
		children: [
			/* @__PURE__ */ x(tl, {
				label: "Search actions, resources, cases",
				variant: "search",
				size: "lg",
				value: a,
				onChange: (e) => o(e.currentTarget.value),
				placeholder: "Search actions, resources, cases…",
				autoFocus: !0
			}),
			/* @__PURE__ */ x("p", {
				className: "mw-meta mt-5 text-muted-foreground",
				children: "Quick actions"
			}),
			/* @__PURE__ */ x("div", {
				className: "mt-3 grid border border-border",
				children: i.map((e) => /* @__PURE__ */ S(I, {
					href: e.href,
					className: "grid min-h-13 grid-cols-[1fr_auto] items-center border-b border-border px-4 no-underline hover:bg-panel",
					onClick: t,
					children: [/* @__PURE__ */ x("span", {
						className: "text-sm font-bold",
						children: e.label
					}), /* @__PURE__ */ x("span", {
						className: "mw-meta text-muted-foreground",
						children: e.shortcut
					})]
				}, e.label))
			}),
			/* @__PURE__ */ x("p", {
				className: "mw-meta mt-5 text-muted-foreground",
				children: "Resources / Auto Menu"
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-3 grid max-h-96 overflow-y-auto border border-border",
				children: [s.map((e) => /* @__PURE__ */ S(I, {
					href: e.href,
					className: "grid min-h-14 grid-cols-[1fr_auto] gap-4 border-b border-border p-3 no-underline hover:bg-panel",
					onClick: t,
					children: [/* @__PURE__ */ S("span", { children: [/* @__PURE__ */ x("span", {
						className: "block text-sm font-bold",
						children: e.label
					}), /* @__PURE__ */ x("span", {
						className: "mt-1 block text-xs text-muted-foreground",
						children: e.description
					})] }), e.shortcut ? /* @__PURE__ */ x("span", {
						className: "mw-meta self-center text-muted-foreground",
						children: e.shortcut
					}) : null]
				}, e.id)), s.length ? null : /* @__PURE__ */ x("p", {
					className: "p-5 text-sm text-muted-foreground",
					children: "No matching command."
				})]
			}),
			/* @__PURE__ */ x("p", {
				className: "mw-meta mt-4 text-muted-foreground",
				children: "↑↓ Navigate / Enter open / Esc close"
			})
		]
	});
}
function uu({ breadcrumbs: e, backendState: n, user: r, unreadCount: i, onOpenMenu: a, onOpenCommands: o, onOpenNotifications: s }) {
	return /* @__PURE__ */ x("header", {
		className: "sticky top-0 z-30 border-b border-border bg-panel/95 backdrop-blur",
		role: "banner",
		children: /* @__PURE__ */ S("div", {
			className: t("flex min-h-17 items-center gap-3 px-3 sm:px-5 lg:px-8", n !== "online" && "flex-wrap py-2 sm:flex-nowrap sm:py-0"),
			children: [
				/* @__PURE__ */ x(ll, {
					label: "Open navigation",
					className: "md:hidden",
					onClick: a,
					children: "≡"
				}),
				/* @__PURE__ */ x("div", {
					className: "min-w-0 flex-1",
					children: /* @__PURE__ */ x(ru, { items: e })
				}),
				/* @__PURE__ */ x("div", {
					className: t(n === "online" ? "hidden sm:block" : "order-last w-full border-t border-border pt-2 sm:order-none sm:w-auto sm:border-t-0 sm:pt-0"),
					role: n === "online" ? void 0 : "status",
					"aria-live": n === "online" ? void 0 : "polite",
					children: /* @__PURE__ */ x(iu, { state: n })
				}),
				/* @__PURE__ */ x(ll, {
					label: "Open command palette",
					"aria-keyshortcuts": "Control+K Meta+K",
					onClick: o,
					children: "⌘"
				}),
				/* @__PURE__ */ x(E, {
					type: "button",
					className: "mw-touch mw-meta relative inline-flex items-center justify-center rounded-full border border-border bg-background px-3 font-bold! tracking-normal!",
					onClick: s,
					"aria-label": `Notifications, ${i} unread`,
					children: i || 0
				}),
				/* @__PURE__ */ x(B, {}),
				/* @__PURE__ */ x(su, {
					name: r.name,
					role: r.role
				})
			]
		})
	});
}
function du({ activeResource: e, breadcrumbs: n, children: r, backendState: i = "online", user: a = {
	name: "Rocksoul",
	role: "researcher"
}, permissions: o = H, resources: s = V, notifications: c = [], commandActions: l, surfacePersonality: u = "operator" }) {
	let [d, f] = T(!1), [p, m] = T(!1), [h, g] = T(!1), [_, v] = T(!1), y = c.filter((e) => e.state === "unread").length;
	return C(() => {
		let e = (e) => {
			(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && (e.preventDefault(), m(!0));
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, []), C(() => {
		document.querySelectorAll(".overflow-x-auto").forEach((e) => {
			e.scrollWidth <= e.clientWidth + 1 || (e.tabIndex = 0, e.getAttribute("role") || e.setAttribute("role", "region"), e.getAttribute("aria-label") || e.setAttribute("aria-label", "Horizontally scrollable content"));
		});
	}), /* @__PURE__ */ S("div", {
		className: "mw-platform min-h-screen bg-background text-foreground",
		"data-surface-personality": u,
		children: [
			/* @__PURE__ */ x("a", {
				href: "#mw-main-content",
				className: "fixed left-3 top-3 z-50 -translate-y-20 bg-primary px-4 py-3 text-sm font-bold text-primary-foreground focus:translate-y-0",
				children: "Skip to main content"
			}),
			/* @__PURE__ */ S("div", {
				className: "flex min-h-screen",
				children: [/* @__PURE__ */ S("aside", {
					className: t("relative hidden shrink-0 border-r border-border bg-panel md:block", _ ? "w-18" : "w-18 lg:w-55"),
					"data-state": _ ? "compact" : "expanded",
					children: [
						/* @__PURE__ */ S("div", {
							className: "flex min-h-28 items-center justify-between border-b border-border px-3",
							children: [
								/* @__PURE__ */ x(aa, {
									compact: _,
									subtitle: "APPLICATION",
									className: t(!_ && "hidden lg:inline-flex")
								}),
								_ ? null : /* @__PURE__ */ x(aa, {
									compact: !0,
									className: "lg:hidden"
								}),
								/* @__PURE__ */ x(ll, {
									label: _ ? "Expand sidebar" : "Compact sidebar",
									size: "sm",
									variant: "ghost",
									className: "hidden lg:inline-flex",
									onClick: () => v((e) => !e),
									children: _ ? "›" : "‹"
								})
							]
						}),
						/* @__PURE__ */ x(au, {
							resources: s,
							activeId: e,
							compact: _,
							permissions: o
						}),
						/* @__PURE__ */ S("div", {
							className: "absolute bottom-6 hidden px-4 lg:block",
							children: [/* @__PURE__ */ x("p", {
								className: "mw-meta text-muted-foreground",
								children: "CMD K / COMMAND"
							}), /* @__PURE__ */ x("p", {
								className: "mw-meta mt-3 text-muted-foreground",
								children: "AUTO MENU / LIVE"
							})]
						})
					]
				}), /* @__PURE__ */ S("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ x(uu, {
						breadcrumbs: n,
						backendState: i,
						user: a,
						unreadCount: y,
						onOpenMenu: () => f(!0),
						onOpenCommands: () => m(!0),
						onOpenNotifications: () => g(!0)
					}), /* @__PURE__ */ x("main", {
						id: "mw-main-content",
						className: "min-w-0",
						tabIndex: -1,
						children: r
					})]
				})]
			}),
			/* @__PURE__ */ S(il, {
				open: d,
				title: "Navigation",
				onClose: () => f(!1),
				position: "left",
				children: [
					/* @__PURE__ */ x(aa, {
						subtitle: "APPLICATION",
						className: "mb-5"
					}),
					/* @__PURE__ */ x("div", {
						className: "mb-4",
						children: /* @__PURE__ */ x(iu, { state: i })
					}),
					/* @__PURE__ */ x(au, {
						resources: s,
						activeId: e,
						permissions: o,
						onNavigate: () => f(!1)
					})
				]
			}),
			/* @__PURE__ */ x(lu, {
				open: p,
				onClose: () => m(!1),
				resources: s,
				permissions: o,
				quickActions: l
			}),
			/* @__PURE__ */ x(ou, {
				open: h,
				onClose: () => g(!1),
				notifications: c
			})
		]
	});
}
// src/components/archive-components.tsx
function ed({ caseId: e, surface: n = "web", variant: r = "auto", homeHref: i = "#top", brandLabel: a = "INDEPENDENT OBSERVATORY", navItems: o = [
	{
		label: "Observe",
		href: "#method"
	},
	{
		label: "Records",
		href: "#method"
	},
	{
		label: "Cases",
		href: "#case"
	},
	{
		label: "Community",
		href: "#method"
	}
], searchHref: s = "#search", liveLabel: c = "Live" }) {
	let [l, u] = T(!1), [d, f] = T(!1), p = w();
	C(() => {
		if (r !== "auto") return;
		let e = () => f(window.scrollY > 24);
		return e(), window.addEventListener("scroll", e, { passive: !0 }), () => window.removeEventListener("scroll", e);
	}, [r]);
	let m = r === "auto" ? d ? "solid" : "transparent" : r, h = m === "compact-mobile";
	return /* @__PURE__ */ S("header", {
		className: t("sticky top-0 z-30 border-b backdrop-blur transition-colors", m === "solid" ? "border-border bg-background/95" : "border-transparent bg-background/80"),
		"data-state": d ? "scrolled" : "default",
		"data-variant": m,
		children: [/* @__PURE__ */ S("div", {
			className: "mw-shell-wide flex min-h-16 items-center justify-between gap-4",
			children: [
				/* @__PURE__ */ S("a", {
					href: i,
					className: "mw-link flex-col items-start justify-center no-underline",
					children: [/* @__PURE__ */ x("span", {
						className: "text-sm font-bold",
						children: "MOONWITNESS"
					}), /* @__PURE__ */ x("span", {
						className: "mw-meta text-muted-foreground",
						children: a
					})]
				}),
				/* @__PURE__ */ S("nav", {
					"aria-label": "Primary",
					className: t("items-center", h ? "hidden" : "hidden md:flex"),
					children: [
						o.map((e) => /* @__PURE__ */ x("a", {
							href: e.href,
							className: "mw-link px-3 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground hover:text-foreground",
							children: e.label
						}, e.label)),
						/* @__PURE__ */ x("a", {
							href: s,
							className: "mw-link px-3 font-mono text-[10px] font-bold uppercase tracking-[0.1em]",
							children: "Search"
						}),
						/* @__PURE__ */ x("span", {
							className: "mw-meta ml-2 border border-success px-2 py-1 text-success",
							children: c
						}),
						/* @__PURE__ */ x(B, {}),
						/* @__PURE__ */ x(z, {
							label: n === "community" ? "Member" : "Guest",
							size: "sm"
						})
					]
				}),
				/* @__PURE__ */ S("div", {
					className: t("items-center gap-2", h ? "flex" : "flex md:hidden"),
					children: [
						e ? /* @__PURE__ */ x("span", {
							className: "mw-meta hidden text-muted-foreground sm:inline",
							children: e
						}) : null,
						/* @__PURE__ */ x("a", {
							href: s,
							className: "mw-touch inline-flex items-center justify-center border border-border px-2 font-mono text-[9px] font-bold uppercase",
							children: "Search"
						}),
						/* @__PURE__ */ x(z, {
							label: n === "community" ? "Member" : "Guest",
							size: "sm"
						}),
						/* @__PURE__ */ x(R, {
							className: "mw-touch border border-border px-3 font-mono text-[10px] font-bold uppercase",
							type: "button",
							"aria-expanded": l,
							"aria-controls": p,
							onClick: () => u(!0),
							children: "Menu"
						})
					]
				})
			]
		}), /* @__PURE__ */ x(il, {
			open: l,
			title: "MoonWitness",
			onClose: () => u(!1),
			position: "right",
			children: /* @__PURE__ */ S("nav", {
				id: p,
				className: "grid",
				children: [[...o, {
					label: "Search",
					href: s
				}].map((e) => /* @__PURE__ */ x("a", {
					href: e.href,
					className: "mw-link border-b border-border font-mono text-xs font-bold uppercase tracking-[0.1em]",
					onClick: () => u(!1),
					children: e.label
				}, e.label)), /* @__PURE__ */ S("div", {
					className: "mt-4 flex items-center justify-between",
					children: [/* @__PURE__ */ x("span", {
						className: "mw-meta text-success",
						children: c
					}), /* @__PURE__ */ x(B, {})]
				})]
			})
		})]
	});
}
var td = {
	STORY: "text-rgbl-red-fg",
	EVENT: "text-rgbl-green-fg",
	PERSON: "text-warning",
	RGBL: "text-rgbl-blue-fg",
	AWS: "text-primary"
};
function nd({ domain: e, recordId: n, repo: r, claim: i, provenance: a, verification: o, status: s, canonical: c, selected: l, flagged: u, sourceHref: d }) {
	return /* @__PURE__ */ S("article", {
		className: t("flex min-h-72 flex-col border bg-card p-4", u ? "border-warning" : l ? "border-foreground" : "border-border"),
		"aria-label": `${e} evidence: ${s}`,
		"data-state": u ? "flagged" : l ? "selected" : "default",
		children: [
			/* @__PURE__ */ S("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ x("span", {
					className: t("mw-eyebrow", td[e]),
					children: e
				}), /* @__PURE__ */ x(L, {
					variant: s,
					children: s
				})]
			}),
			/* @__PURE__ */ x("p", {
				className: "mw-meta mt-4 text-muted-foreground",
				children: n
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-3 text-base font-bold",
				children: i
			}),
			/* @__PURE__ */ S("dl", {
				className: "mw-meta mt-5 grid gap-2 border-t border-border pt-4",
				children: [
					/* @__PURE__ */ S("div", {
						className: "flex justify-between gap-3",
						children: [/* @__PURE__ */ x("dt", {
							className: "text-muted-foreground",
							children: "Repo"
						}), /* @__PURE__ */ x("dd", { children: r })]
					}),
					/* @__PURE__ */ S("div", {
						className: "flex justify-between gap-3",
						children: [/* @__PURE__ */ x("dt", {
							className: "text-muted-foreground",
							children: "Provenance"
						}), /* @__PURE__ */ x("dd", {
							className: "text-right",
							children: a
						})]
					}),
					/* @__PURE__ */ S("div", {
						className: "flex justify-between gap-3",
						children: [/* @__PURE__ */ x("dt", {
							className: "text-muted-foreground",
							children: "Verification"
						}), /* @__PURE__ */ x("dd", { children: o })]
					}),
					/* @__PURE__ */ S("div", {
						className: "flex justify-between gap-3",
						children: [/* @__PURE__ */ x("dt", {
							className: "text-muted-foreground",
							children: "Canonical"
						}), /* @__PURE__ */ x("dd", { children: c ? "YES" : "NO" })]
					})
				]
			}),
			/* @__PURE__ */ x("a", {
				href: d ?? "#evidence",
				className: "mw-link mt-auto pt-4 font-mono text-[10px] font-bold uppercase tracking-[0.1em] underline",
				children: "Inspect source →"
			})
		]
	});
}
function U({ repo: e, domain: n, status: r, records: i, schema: a, lastSync: o, variant: s = "public" }) {
	let c = r === "healthy" ? "supported" : r === "degraded" ? "partial" : r === "offline" ? "contested" : "info";
	return /* @__PURE__ */ S("article", {
		className: t("mw-panel", s === "platform" ? "p-3" : "p-4"),
		"data-surface": s,
		children: [/* @__PURE__ */ S("div", {
			className: "flex items-start justify-between gap-3",
			children: [/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("p", {
				className: "mw-eyebrow text-muted-foreground",
				children: n
			}), /* @__PURE__ */ x("h3", {
				className: t("mt-2 font-bold", s === "platform" ? "text-sm" : "text-base"),
				children: e
			})] }), /* @__PURE__ */ x(L, {
				variant: c,
				children: r
			})]
		}), /* @__PURE__ */ S("dl", {
			className: "mw-meta mt-6 grid gap-2 text-muted-foreground",
			children: [
				/* @__PURE__ */ S("div", {
					className: "flex justify-between",
					children: [/* @__PURE__ */ x("dt", { children: "Records" }), /* @__PURE__ */ x("dd", {
						className: "text-foreground",
						children: i
					})]
				}),
				/* @__PURE__ */ S("div", {
					className: "flex justify-between",
					children: [/* @__PURE__ */ x("dt", { children: "Schema" }), /* @__PURE__ */ x("dd", {
						className: "text-foreground",
						children: a
					})]
				}),
				/* @__PURE__ */ S("div", {
					className: "flex justify-between",
					children: [/* @__PURE__ */ x("dt", { children: "Last sync" }), /* @__PURE__ */ x("dd", {
						className: "text-foreground",
						children: o
					})]
				})
			]
		})]
	});
}
function W({ id: e, variant: n = "record", sourceId: r, title: i, excerpt: a, citation: o, provenance: s, verification: c }) {
	return /* @__PURE__ */ S("figure", {
		id: e,
		className: t("scroll-mt-24 border bg-card p-5", n === "legal-instrument" ? "border-primary" : "border-border"),
		children: [
			/* @__PURE__ */ S("figcaption", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ x("span", {
					className: "mw-eyebrow text-muted-foreground",
					children: r
				}), /* @__PURE__ */ x(L, {
					variant: n === "legal-instrument" ? "contested" : "info",
					children: c
				})]
			}),
			/* @__PURE__ */ x("h3", {
				className: "mt-4 text-lg font-bold",
				children: i
			}),
			/* @__PURE__ */ x("blockquote", {
				className: "mt-3 max-w-3xl text-sm leading-6 text-muted-foreground",
				children: a
			}),
			/* @__PURE__ */ S("dl", {
				className: "mw-meta mt-5 grid gap-2 border-t border-border pt-4 text-muted-foreground",
				children: [/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("dt", {
					className: "inline",
					children: "Citation / "
				}), /* @__PURE__ */ x("dd", {
					className: "inline text-foreground",
					children: o
				})] }), /* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("dt", {
					className: "inline",
					children: "Provenance / "
				}), /* @__PURE__ */ x("dd", {
					className: "inline text-foreground",
					children: s
				})] })]
			})
		]
	});
}
function rd({ code: e, source: n, locator: r, variant: i = "inline" }) {
	let [a, o] = T(!1), s = `${e} · ${n} · ${r}`;
	return i === "inline" ? /* @__PURE__ */ x(R, {
		type: "button",
		className: "mw-touch inline-flex items-center border-b border-border font-mono text-[10px] uppercase tracking-[0.08em] hover:border-foreground",
		onClick: () => {
			navigator.clipboard?.writeText(s), o(!0);
		},
		children: a ? "Copied" : e
	}) : /* @__PURE__ */ S("div", {
		className: t("border p-4", i === "legal" ? "border-primary bg-legal-paper text-legal-ink" : "border-border bg-card"),
		children: [
			/* @__PURE__ */ x("p", {
				className: "mw-meta",
				children: e
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-2 text-sm font-semibold",
				children: n
			}),
			/* @__PURE__ */ x("p", {
				className: "mw-meta mt-2 opacity-70",
				children: r
			}),
			/* @__PURE__ */ x(R, {
				className: "mt-4",
				variant: i === "legal" ? "danger" : "secondary",
				onClick: () => {
					navigator.clipboard?.writeText(s), o(!0);
				},
				children: a ? "Copied" : "Copy citation"
			})
		]
	});
}
function id({ timestamp: e, title: n, description: r, source: i, status: a, flagged: o, variant: s = "event" }) {
	return /* @__PURE__ */ S("article", {
		className: t("grid gap-3 border-l-2 py-4 pl-4 sm:grid-cols-[120px_1fr]", o ? "border-warning" : "border-border"),
		"data-variant": s,
		"data-state": o ? "flagged" : "default",
		children: [/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("p", {
			className: "mw-meta text-muted-foreground",
			children: e
		}), /* @__PURE__ */ S("p", {
			className: "mw-meta mt-1",
			children: [
				s,
				" · ",
				a
			]
		})] }), /* @__PURE__ */ S("div", { children: [
			/* @__PURE__ */ x("h3", {
				className: "text-sm font-bold",
				children: n
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-2 text-sm leading-6 text-muted-foreground",
				children: r
			}),
			/* @__PURE__ */ x("p", {
				className: "mw-meta mt-3 text-muted-foreground",
				children: i
			})
		] })]
	});
}
function ad({ kind: e, author: n, role: r, body: i, timestamp: a, state: o = "default", replies: s = 0, actions: c }) {
	let l = e === "question" ? "info" : e === "moderator-note" ? "verified" : o === "reported" ? "contested" : "neutral";
	return o === "hidden" ? /* @__PURE__ */ S("article", {
		className: "border-b border-border py-5 opacity-70",
		"data-state": "hidden",
		children: [/* @__PURE__ */ x(L, {
			variant: "unresolved",
			children: "hidden"
		}), /* @__PURE__ */ x("p", {
			className: "mt-3 text-sm text-muted-foreground",
			children: "This item is hidden by moderation."
		})]
	}) : /* @__PURE__ */ S("article", {
		className: t("border-b border-border py-5", o === "reported" && "border-l-2 border-l-primary pl-4"),
		"data-state": o,
		children: [
			/* @__PURE__ */ S("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ x(z, {
						label: n,
						size: "sm"
					}),
					/* @__PURE__ */ x("strong", {
						className: "text-sm",
						children: n
					}),
					/* @__PURE__ */ x(L, {
						variant: l,
						children: e
					}),
					o === "default" ? null : /* @__PURE__ */ x(L, {
						variant: o === "reported" ? "contested" : "neutral",
						children: o
					})
				]
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-4 max-w-3xl text-sm leading-6",
				children: i
			}),
			/* @__PURE__ */ S("div", {
				className: "mw-meta mt-4 flex flex-wrap items-center gap-3 text-muted-foreground",
				children: [
					/* @__PURE__ */ S("span", { children: [
						r,
						" · ",
						a
					] }),
					/* @__PURE__ */ S("span", { children: [s, " replies"] }),
					/* @__PURE__ */ S("span", { children: ["moderation: ", o] })
				]
			}),
			c ? /* @__PURE__ */ x("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: c
			}) : null
		]
	});
}
function od({ id: e, state: n, title: r, body: i, canonicalEvidence: a = !1, submitter: o = "community member", source: s = "provenance pending", reviewer: c = "unassigned", reviewActions: l }) {
	let u = n === "verified" ? "verified" : n === "rejected" ? "contested" : n === "needs-context" ? "partial" : n === "in-review" ? "info" : "unresolved";
	return /* @__PURE__ */ S("article", {
		className: t("border bg-card p-4", n === "needs-context" ? "border-warning" : "border-border"),
		"data-state": n,
		children: [
			/* @__PURE__ */ S("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ x("p", {
					className: "mw-meta text-muted-foreground",
					children: e
				}), /* @__PURE__ */ x(L, {
					variant: u,
					children: n.replace("-", " ")
				})]
			}),
			/* @__PURE__ */ x("h3", {
				className: "mt-4 text-sm font-bold",
				children: r
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-2 text-sm leading-6 text-muted-foreground",
				children: i
			}),
			/* @__PURE__ */ S("dl", {
				className: "mw-meta mt-4 grid gap-1 border-t border-border pt-4 text-muted-foreground",
				children: [
					/* @__PURE__ */ S("div", {
						className: "flex justify-between gap-3",
						children: [/* @__PURE__ */ x("dt", { children: "Submitter" }), /* @__PURE__ */ x("dd", {
							className: "text-foreground",
							children: o
						})]
					}),
					/* @__PURE__ */ S("div", {
						className: "flex justify-between gap-3",
						children: [/* @__PURE__ */ x("dt", { children: "Source" }), /* @__PURE__ */ x("dd", {
							className: "text-right text-foreground",
							children: s
						})]
					}),
					/* @__PURE__ */ S("div", {
						className: "flex justify-between gap-3",
						children: [/* @__PURE__ */ x("dt", { children: "Reviewer" }), /* @__PURE__ */ x("dd", {
							className: "text-foreground",
							children: c
						})]
					}),
					/* @__PURE__ */ S("div", {
						className: "flex justify-between gap-3",
						children: [/* @__PURE__ */ x("dt", { children: "Canonical" }), /* @__PURE__ */ x("dd", {
							className: "text-foreground",
							children: a ? "YES" : "NO"
						})]
					})
				]
			}),
			l ? /* @__PURE__ */ x("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: l
			}) : null
		]
	});
}
function sd({ title: e, body: n, unread: r, variant: i = "system" }) {
	return /* @__PURE__ */ S("article", {
		className: t("border-b border-border p-4", r && "bg-panel"),
		"data-variant": i,
		"data-state": r ? "unread" : "read",
		children: [
			/* @__PURE__ */ S("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ x("p", {
					className: "text-sm font-bold",
					children: e
				}), /* @__PURE__ */ x(L, {
					variant: r ? "info" : "neutral",
					children: i
				})]
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-1 text-xs leading-5 text-muted-foreground",
				children: n
			}),
			/* @__PURE__ */ x("p", {
				className: "mw-meta mt-2 text-muted-foreground",
				children: r ? "Unread" : "Read"
			})
		]
	});
}
function cd({ repo: e, status: t, commit: n = "fixture", schema: r = "v1", records: i = "—", queue: a = 0, errors: o = 0, lastSync: s = "now", action: c }) {
	let l = t === "online" ? "supported" : t === "degraded" ? "partial" : t === "offline" ? "contested" : "info";
	return /* @__PURE__ */ S("div", {
		className: "grid min-h-11 grid-cols-[1.5fr_auto] items-center gap-3 border-b border-border bg-card px-3 py-2 md:grid-cols-[1.5fr_.8fr_.7fr_.6fr_.6fr_.6fr_.8fr_auto_auto]",
		children: [
			/* @__PURE__ */ x("span", {
				className: "mw-meta",
				children: e
			}),
			/* @__PURE__ */ x("span", {
				className: "md:hidden",
				children: /* @__PURE__ */ x(L, {
					variant: l,
					children: t
				})
			}),
			/* @__PURE__ */ x("span", {
				className: "mw-meta hidden text-muted-foreground md:block",
				children: n
			}),
			/* @__PURE__ */ x("span", {
				className: "mw-meta hidden text-muted-foreground md:block",
				children: r
			}),
			/* @__PURE__ */ x("span", {
				className: "mw-meta hidden text-muted-foreground md:block",
				children: i
			}),
			/* @__PURE__ */ S("span", {
				className: "mw-meta hidden text-muted-foreground md:block",
				children: ["Q ", a]
			}),
			/* @__PURE__ */ S("span", {
				className: "mw-meta hidden text-muted-foreground md:block",
				children: ["E ", o]
			}),
			/* @__PURE__ */ x("span", {
				className: "mw-meta hidden text-muted-foreground md:block",
				children: s
			}),
			/* @__PURE__ */ x("span", {
				className: "hidden md:block",
				children: /* @__PURE__ */ x(L, {
					variant: l,
					children: t
				})
			}),
			/* @__PURE__ */ x("span", {
				className: "hidden md:block",
				children: c
			})
		]
	});
}
function G({ timestamp: e, actor: t, action: n, resource: r, result: i, traceId: a }) {
	return /* @__PURE__ */ x("div", {
		className: "grid gap-1 border-b border-border px-3 py-3 text-xs md:grid-cols-[130px_1fr_1fr_1fr_1fr_1fr]",
		children: [
			e,
			t,
			n,
			r,
			i,
			a
		].map((e, t) => /* @__PURE__ */ x("span", {
			className: t === 0 ? "mw-meta text-muted-foreground" : "font-mono text-[10px]",
			children: e
		}, t))
	});
}
function K({ label: e, value: n, context: r, delta: i, tone: a = "neutral" }) {
	let o = a === "good" ? "text-success" : a === "warning" ? "text-warning" : a === "critical" ? "text-primary" : "text-foreground";
	return /* @__PURE__ */ S("article", {
		className: "border border-border bg-card p-4",
		"data-variant": a,
		children: [
			/* @__PURE__ */ S("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ x("p", {
					className: "mw-meta text-muted-foreground",
					children: e
				}), i ? /* @__PURE__ */ x("span", {
					className: t("mw-meta", o),
					children: i
				}) : null]
			}),
			/* @__PURE__ */ x("p", {
				className: t("mt-3 text-4xl font-black", o),
				children: n
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-2 text-xs leading-5 text-muted-foreground",
				children: r
			})
		]
	});
}
function ld({ active: e = "Cases", collapsed: n = !1 }) {
	let r = e.toLowerCase().replace(/\s+/g, "-");
	return /* @__PURE__ */ S("aside", {
		className: t("hidden min-h-[calc(100vh-64px)] shrink-0 flex-col border-r border-border bg-panel md:flex", n ? "w-[72px]" : "w-[72px] lg:w-[220px]"),
		"data-state": n ? "collapsed" : "expanded",
		"data-navigation": "auto-menu",
		children: [
			/* @__PURE__ */ S("div", {
				className: "border-b border-border p-3",
				children: [/* @__PURE__ */ x("p", {
					className: "mw-meta text-primary",
					children: n ? "MW" : "MoonWitness"
				}), n ? null : /* @__PURE__ */ x("p", {
					className: "mw-meta mt-1 hidden text-muted-foreground lg:block",
					children: "Workspace / Research"
				})]
			}),
			/* @__PURE__ */ x("div", {
				className: "flex-1",
				children: /* @__PURE__ */ x(au, {
					resources: V,
					activeId: r,
					compact: n,
					permissions: ["authz:read", "audit:read"]
				})
			}),
			/* @__PURE__ */ S("div", {
				className: "border-t border-border p-3",
				children: [/* @__PURE__ */ x("p", {
					className: "mw-meta text-success",
					children: n ? "●" : "System / online"
				}), n ? null : /* @__PURE__ */ S("div", {
					className: "mt-2 hidden items-center gap-2 lg:flex",
					children: [/* @__PURE__ */ x(z, {
						label: "Researcher",
						size: "xs"
					}), /* @__PURE__ */ x("span", {
						className: "mw-meta text-muted-foreground",
						children: "Researcher / fixture"
					})]
				})]
			})
		]
	});
}
function ud({ resultCount: e = 4, chips: t = [
	"All records",
	"Canonical",
	"Source-linked"
] }) {
	return /* @__PURE__ */ S("form", {
		id: "search",
		className: "grid gap-4 border border-border bg-card p-4",
		onSubmit: (e) => e.preventDefault(),
		children: [/* @__PURE__ */ S("div", {
			className: "grid gap-3 md:grid-cols-[1fr_220px_180px_auto]",
			children: [
				/* @__PURE__ */ x(tl, {
					label: "Search",
					variant: "search",
					placeholder: "Search records, IDs, sources…"
				}),
				/* @__PURE__ */ x(el, {
					label: "Status",
					defaultValue: "all",
					options: [
						{
							label: "All states",
							value: "all"
						},
						{
							label: "Supported",
							value: "supported"
						},
						{
							label: "Partial",
							value: "partial"
						},
						{
							label: "Unresolved",
							value: "unresolved"
						}
					]
				}),
				/* @__PURE__ */ x(el, {
					label: "Sort",
					defaultValue: "relevance",
					options: [
						{
							label: "Relevance",
							value: "relevance"
						},
						{
							label: "Newest",
							value: "newest"
						},
						{
							label: "Source",
							value: "source"
						}
					]
				}),
				/* @__PURE__ */ x("div", {
					className: "self-end",
					children: /* @__PURE__ */ x(R, {
						type: "submit",
						children: "Apply"
					})
				})
			]
		}), /* @__PURE__ */ S("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ x("div", {
				className: "flex flex-wrap gap-2",
				children: t.map((e) => /* @__PURE__ */ x(L, {
					variant: "neutral",
					children: e
				}, e))
			}), /* @__PURE__ */ S("p", {
				className: "mw-meta text-muted-foreground",
				children: [e, " results"]
			})]
		})]
	});
}
function q({ state: e, traceId: t = "TRACE-UNAVAILABLE", lastKnownState: n = "No cached state available.", requiredPermission: r = "resource:read", currentRole: i = "researcher", onRetry: a, onRequestAccess: o, onClearFilters: s }) {
	let c = N(), l = a ?? (() => c.onRetry?.(e)), u = o ?? (() => c.onRequestAccess?.({
		permission: r,
		currentRole: i
	})), d = s ?? c.onClearFilters;
	return e === "loading" ? /* @__PURE__ */ S("div", {
		className: "border border-border bg-card p-6",
		"aria-busy": "true",
		children: [
			/* @__PURE__ */ x("p", {
				className: "mw-eyebrow text-success",
				children: "Loading"
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-6 grid gap-4",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ x("div", { className: "h-5 w-full rounded-full bg-background" }),
					/* @__PURE__ */ x("div", { className: "h-5 w-3/4 rounded-full bg-background" }),
					/* @__PURE__ */ x("div", { className: "h-24 w-full rounded-[8px] bg-background" }),
					/* @__PURE__ */ x("div", { className: "h-24 w-full rounded-[8px] bg-background" })
				]
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-6 text-sm text-muted-foreground",
				children: "Preserve layout. No jumping."
			})
		]
	}) : e === "error" ? /* @__PURE__ */ S("div", {
		className: "border border-primary bg-card p-6",
		role: "alert",
		children: [
			/* @__PURE__ */ x("p", {
				className: "mw-eyebrow text-primary",
				children: "Error"
			}),
			/* @__PURE__ */ x("h3", {
				className: "mt-4 text-lg font-bold",
				children: "Couldn’t load records."
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: "Backend is reachable, but the query failed. Existing records are unchanged."
			}),
			/* @__PURE__ */ S("p", {
				className: "mw-meta mt-4 text-muted-foreground",
				children: ["Trace / ", t]
			}),
			/* @__PURE__ */ x(R, {
				className: "mt-5",
				variant: "danger",
				onClick: () => void l?.(),
				children: "Try again"
			})
		]
	}) : e === "offline" ? /* @__PURE__ */ S("div", {
		className: "border border-warning bg-card p-6",
		role: "status",
		children: [
			/* @__PURE__ */ x("p", {
				className: "mw-eyebrow text-warning",
				children: "Backend offline"
			}),
			/* @__PURE__ */ x("h3", {
				className: "mt-4 text-lg font-bold",
				children: "The service is unreachable."
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: "This is a connectivity failure, not an empty result."
			}),
			/* @__PURE__ */ S("p", {
				className: "mw-meta mt-4 text-muted-foreground",
				children: ["Last known state / ", n]
			}),
			/* @__PURE__ */ x(R, {
				className: "mt-5",
				variant: "secondary",
				onClick: () => void l?.(),
				children: "Retry connection"
			})
		]
	}) : e === "forbidden" ? /* @__PURE__ */ S("div", {
		className: "border border-primary bg-card p-6",
		role: "alert",
		children: [
			/* @__PURE__ */ x("p", {
				className: "mw-eyebrow text-primary",
				children: "Forbidden"
			}),
			/* @__PURE__ */ x("h3", {
				className: "mt-4 text-lg font-bold",
				children: "This action needs more access."
			}),
			/* @__PURE__ */ S("dl", {
				className: "mw-meta mt-4 grid gap-2 text-muted-foreground",
				children: [/* @__PURE__ */ S("div", {
					className: "flex justify-between gap-3",
					children: [/* @__PURE__ */ x("dt", { children: "Required" }), /* @__PURE__ */ x("dd", {
						className: "text-foreground",
						children: r
					})]
				}), /* @__PURE__ */ S("div", {
					className: "flex justify-between gap-3",
					children: [/* @__PURE__ */ x("dt", { children: "Current role" }), /* @__PURE__ */ x("dd", {
						className: "text-foreground",
						children: i
					})]
				})]
			}),
			/* @__PURE__ */ x(R, {
				className: "mt-5",
				variant: "danger",
				onClick: () => void u?.(),
				children: "Request access"
			})
		]
	}) : /* @__PURE__ */ S("div", {
		className: "border border-info bg-card p-6",
		children: [
			/* @__PURE__ */ x("p", {
				className: "mw-eyebrow text-info",
				children: "Empty"
			}),
			/* @__PURE__ */ x("h3", {
				className: "mt-4 text-lg font-bold",
				children: "Nothing here yet."
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: "Change filters or create a record."
			}),
			/* @__PURE__ */ x(R, {
				className: "mt-5",
				variant: "secondary",
				onClick: () => void d?.(),
				children: "Clear filters"
			})
		]
	});
}
function dd({ mode: e = "context", onSubmit: n }) {
	let r = e === "question", i = N(), [a, o] = T(""), [s, c] = T(""), l = n ?? i.onCommunitySubmit;
	return /* @__PURE__ */ S("form", {
		className: t("border bg-card p-4", r ? "border-info" : "border-primary"),
		onSubmit: (t) => {
			t.preventDefault(), s.trim() && (l?.({
				mode: e,
				source: r ? void 0 : a.trim() || void 0,
				body: s.trim()
			}), c(""), r || o(""));
		},
		children: [
			/* @__PURE__ */ x("p", {
				className: t("mw-eyebrow", r ? "text-info" : "text-primary"),
				children: r ? "Ask a question" : "Submit context"
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-3 text-lg font-bold",
				children: r ? "Question the score. Keep the evidence intact." : "Source first. Interpretation later."
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-4 grid gap-4",
				children: [
					r ? null : /* @__PURE__ */ x(tl, {
						label: "Source / provenance",
						value: a,
						onChange: (e) => o(e.currentTarget.value),
						placeholder: "Paste source ID or locator"
					}),
					/* @__PURE__ */ x(nl, {
						label: r ? "Question" : "Context",
						value: s,
						onChange: (e) => c(e.currentTarget.value),
						maxLength: 600,
						characterCount: !0,
						placeholder: r ? "What needs explanation?" : "What does this add, and what remains uncertain?"
					}),
					/* @__PURE__ */ x(R, {
						type: "submit",
						disabled: !s.trim(),
						children: r ? "Ask question" : "Submit context"
					})
				]
			})
		]
	});
}
function ef({ caseId: e, title: n, summary: r, status: i, traceCount: a, updatedAt: o, variant: s = "default", selected: c = !1 }) {
	return /* @__PURE__ */ S("article", {
		className: t("border bg-card transition-colors hover:border-border-strong", s === "compact" ? "p-3" : "p-5", c ? "border-foreground" : s === "featured" ? "border-primary" : "border-border"),
		"data-variant": s,
		"data-state": c ? "selected" : "default",
		children: [
			/* @__PURE__ */ S("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ S("span", {
					className: "mw-meta text-muted-foreground",
					children: ["CASE / ", e]
				}), /* @__PURE__ */ x(L, {
					variant: i,
					children: i
				})]
			}),
			/* @__PURE__ */ x("h3", {
				className: t("mw-display mt-5 font-black uppercase", s === "compact" ? "text-lg" : "text-2xl"),
				children: n
			}),
			s === "compact" ? null : /* @__PURE__ */ x("p", {
				className: "mt-3 text-sm leading-6 text-muted-foreground",
				children: r
			}),
			/* @__PURE__ */ S("div", {
				className: "mw-meta mt-5 flex flex-wrap gap-4 border-t border-border pt-4 text-muted-foreground",
				children: [/* @__PURE__ */ S("span", { children: [a, " traces"] }), /* @__PURE__ */ S("span", { children: ["updated ", o] })]
			})
		]
	});
}
function tf({ type: e, label: n, highlighted: r = !1, dimmed: i = !1 }) {
	return /* @__PURE__ */ x("span", {
		className: t("inline-flex min-h-8 items-center border-l-2 pl-2 font-mono text-[10px] font-bold uppercase tracking-[0.08em]", e === "supports" || e === "temporal" ? "border-success" : e === "identity" ? "border-warning" : e === "references" ? "border-info" : "border-primary", r ? "text-foreground" : "text-muted-foreground", i && "opacity-80"),
		"aria-label": `${e} relationship${n ? `: ${n}` : ""}`,
		children: n ?? e
	});
}
function nf({ children: e, active: n = !0, legalState: r = "unresolved" }) {
	return /* @__PURE__ */ S("section", {
		className: t("border-t-2 pt-5", n ? "border-primary" : "border-border"),
		"aria-label": "AWS legal boundary",
		children: [/* @__PURE__ */ S("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ x("p", {
				className: t("mw-eyebrow", n ? "text-primary" : "text-muted-foreground"),
				children: "THE BOUNDARY / AWS"
			}), /* @__PURE__ */ x(L, {
				variant: n ? "disputed" : "unresolved",
				children: r
			})]
		}), e ? /* @__PURE__ */ x("div", {
			className: "mt-4",
			children: e
		}) : null]
	});
}
function rf({ entries: e, filter: t = "all" }) {
	let n = t === "all" ? e : e.filter((e) => (e.variant ?? "event") === t);
	return /* @__PURE__ */ S("section", {
		"aria-label": "Case timeline",
		children: [/* @__PURE__ */ x("div", {
			className: "mb-3 flex flex-wrap gap-2",
			"aria-label": "Timeline filters",
			children: [
				"all",
				"event",
				"source",
				"decision",
				"community"
			].map((e) => /* @__PURE__ */ x(L, {
				variant: e === t ? "info" : "neutral",
				children: e
			}, e))
		}), /* @__PURE__ */ x("div", {
			className: "border-t border-border",
			children: n.map((e) => /* @__PURE__ */ x(id, { ...e }, `${e.timestamp}-${e.title}`))
		})]
	});
}
// src/components/case-header.tsx
function af({ caseId: e, eyebrow: n, title: r, summary: i, status: a, variant: o = "public", metadata: s = [], actions: c }) {
	return /* @__PURE__ */ S("header", {
		className: t("border-b border-border pb-7", o === "platform" && "pb-5"),
		children: [/* @__PURE__ */ S("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ x("p", {
				className: "mw-eyebrow text-primary",
				children: n
			}), /* @__PURE__ */ S("p", {
				className: "mw-meta text-muted-foreground",
				children: ["Case / ", e]
			})]
		}), /* @__PURE__ */ S("div", {
			className: t("mt-7", o === "platform" ? "max-w-4xl" : "max-w-5xl"),
			children: [
				/* @__PURE__ */ x("h1", {
					className: t("mw-display text-balance font-black uppercase", o === "platform" ? "text-[clamp(2.5rem,5vw,4rem)] leading-[0.95]" : "text-[clamp(3rem,8vw,5.25rem)] leading-[0.92]"),
					children: r
				}),
				/* @__PURE__ */ x("p", {
					className: "mw-reading mt-6 text-pretty text-base leading-7 text-muted-foreground sm:text-lg",
					children: i
				}),
				/* @__PURE__ */ S("div", {
					className: "mt-5 flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ x(L, {
						variant: a,
						children: a
					}), s.map((e) => /* @__PURE__ */ S("span", {
						className: "mw-meta text-muted-foreground",
						children: [
							e.label,
							": ",
							/* @__PURE__ */ x("span", {
								className: "text-foreground",
								children: e.value
							})
						]
					}, e.label))]
				}),
				c ? /* @__PURE__ */ x("div", {
					className: "mt-5 flex flex-wrap gap-2",
					children: c
				}) : null
			]
		})]
	});
}
// src/components/correlation-score.tsx
function of({ score: e, confidence: t, explanation: n, dimensions: r, methodHref: i = "#method", variant: a = "detailed" }) {
	let o = w();
	return /* @__PURE__ */ S("section", {
		className: "border border-border bg-panel p-5",
		"aria-labelledby": o,
		children: [
			/* @__PURE__ */ x("p", {
				className: "mw-meta text-muted-foreground",
				children: a === "summary" ? "Correlation" : "Correlation preview"
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-3 flex flex-wrap items-end gap-x-5 gap-y-2",
				children: [/* @__PURE__ */ x("h3", {
					id: o,
					className: a === "summary" ? "mw-display text-5xl font-black" : "mw-display text-6xl font-black",
					children: e.toFixed(2)
				}), /* @__PURE__ */ S("div", {
					className: "pb-1",
					children: [/* @__PURE__ */ x("p", {
						className: "mw-meta text-success",
						children: t
					}), /* @__PURE__ */ x("p", {
						className: "mt-2 max-w-xl text-sm leading-6 text-muted-foreground",
						children: n
					})]
				})]
			}),
			a === "detailed" ? /* @__PURE__ */ x("div", {
				className: "mt-6 grid gap-3",
				children: r.map((e) => /* @__PURE__ */ S("div", {
					className: "grid grid-cols-[minmax(100px,1fr)_1.6fr_auto] items-center gap-3",
					children: [
						/* @__PURE__ */ x("span", {
							className: "mw-meta text-muted-foreground",
							children: e.label
						}),
						/* @__PURE__ */ x("div", {
							className: "h-2 overflow-hidden rounded-full bg-card",
							"aria-hidden": "true",
							children: /* @__PURE__ */ x("div", {
								className: e.tone === "warning" ? "h-full bg-warning" : "h-full bg-success",
								style: { width: `${Math.round(e.value * 100)}%` }
							})
						}),
						/* @__PURE__ */ x("span", {
							className: e.tone === "warning" ? "mw-meta text-warning" : "mw-meta text-success",
							children: e.value.toFixed(2)
						})
					]
				}, e.label))
			}) : /* @__PURE__ */ S("p", {
				className: "mw-meta mt-4 text-warning",
				children: [
					"Identity ",
					r.find((e) => e.label === "Identity")?.value.toFixed(2) ?? "—",
					" · still blocking closure"
				]
			}),
			/* @__PURE__ */ x("a", {
				href: i,
				className: "mw-link mt-5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] underline",
				children: "How this score is weighed →"
			})
		]
	});
}
// src/components/domain-record-summary.tsx
function sf({ records: e, className: t = "" }) {
	return /* @__PURE__ */ x("div", {
		className: t,
		"data-testid": "domain-record-summary",
		children: e.map((e) => {
			let t = da(e.domain), n = /* @__PURE__ */ S(b, { children: [
				/* @__PURE__ */ x("strong", { children: e.domain }),
				/* @__PURE__ */ x("span", { children: e.title }),
				/* @__PURE__ */ S("code", { children: [t.prefix, e.recordId] }),
				e.status ? /* @__PURE__ */ x("span", { children: e.status }) : null
			] });
			return e.href ? /* @__PURE__ */ x("a", {
				href: e.href,
				"data-domain": e.domain,
				"data-repository": t.repository,
				children: n
			}, `${e.domain}:${e.recordId}`) : /* @__PURE__ */ x("article", {
				"data-domain": e.domain,
				"data-repository": t.repository,
				children: n
			}, `${e.domain}:${e.recordId}`);
		})
	});
}
// src/components/evidence-graph.tsx
var cf = {
	STORY: "text-rgbl-red-fg border-rgbl-red",
	EVENT: "text-rgbl-green-fg border-rgbl-green",
	PERSON: "text-warning border-warning",
	RGBL: "text-rgbl-blue-fg border-rgbl-blue",
	TEXT: "text-rgbl-blue-fg border-rgbl-blue",
	AWS: "text-primary border-primary",
	LAW: "text-primary border-primary",
	PERSPECTIVE: "text-warning border-warning",
	RELATIONSHIP: "text-foreground border-primary",
	CASE: "text-foreground border-primary"
}, lf = {
	STORY: "left-[8%] top-[10%]",
	EVENT: "right-[8%] top-[10%]",
	PERSON: "bottom-[10%] left-[8%]",
	RGBL: "bottom-[10%] right-[8%]"
}, uf = [
	{
		type: "supports",
		label: "supports",
		className: "border-success"
	},
	{
		type: "temporal",
		label: "temporal",
		className: "border-rgbl-green"
	},
	{
		type: "references",
		label: "references",
		className: "border-rgbl-blue"
	},
	{
		type: "identity",
		label: "identity / unresolved",
		className: "border-warning"
	},
	{
		type: "contradicts",
		label: "contradicts",
		className: "border-primary"
	},
	{
		type: "legal",
		label: "legal / downstream",
		className: "border-primary"
	}
];
function df({ records: e, score: n }) {
	let r = w(), [i, a] = T("EVENT"), o = e.find((e) => e.domain === i);
	return /* @__PURE__ */ S("section", {
		"aria-labelledby": r,
		className: "border border-border bg-card p-5",
		children: [
			/* @__PURE__ */ S("div", {
				className: "flex flex-wrap items-start justify-between gap-4",
				children: [/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("p", {
					className: "mw-meta text-muted-foreground",
					children: "Relationship graph"
				}), /* @__PURE__ */ x("h3", {
					id: r,
					className: "mw-display mt-2 text-2xl font-bold",
					children: "Separate records. Shared correlation layer."
				})] }), /* @__PURE__ */ x(L, {
					variant: "unresolved",
					children: "not causation"
				})]
			}),
			/* @__PURE__ */ S("div", {
				className: "relative mx-auto mt-6 aspect-square w-full max-w-[430px]",
				"aria-label": "Interactive case relationship graph",
				children: [
					/* @__PURE__ */ S("svg", {
						className: "absolute inset-0 size-full",
						viewBox: "0 0 100 100",
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ x("line", {
								x1: "50",
								y1: "50",
								x2: "22",
								y2: "22",
								className: "text-rgbl-red",
								stroke: "currentColor",
								strokeWidth: "0.5",
								strokeDasharray: "2 2"
							}),
							/* @__PURE__ */ x("line", {
								x1: "50",
								y1: "50",
								x2: "78",
								y2: "22",
								className: "text-rgbl-green",
								stroke: "currentColor",
								strokeWidth: "0.5",
								strokeDasharray: "2 2"
							}),
							/* @__PURE__ */ x("line", {
								x1: "50",
								y1: "50",
								x2: "22",
								y2: "78",
								className: "text-warning",
								stroke: "currentColor",
								strokeWidth: "0.5",
								strokeDasharray: "2 2"
							}),
							/* @__PURE__ */ x("line", {
								x1: "50",
								y1: "50",
								x2: "78",
								y2: "78",
								className: "text-rgbl-blue",
								stroke: "currentColor",
								strokeWidth: "0.5",
								strokeDasharray: "2 2"
							})
						]
					}),
					/* @__PURE__ */ x(ep, {
						type: "CASE",
						label: n.toFixed(2),
						status: "correlation",
						relationCount: 4,
						state: i === "CASE" ? "selected" : "default",
						className: "absolute left-1/2 top-1/2 size-[clamp(82px,22vw,104px)] -translate-x-1/2 -translate-y-1/2",
						onSelect: () => a("CASE")
					}),
					e.map((e) => /* @__PURE__ */ x(ep, {
						type: e.domain,
						label: e.domain,
						status: e.status,
						relationCount: 1,
						state: i === e.domain ? "selected" : e.domain === "PERSON" ? "unresolved" : "default",
						className: t("absolute", lf[e.domain]),
						onSelect: () => a(e.domain)
					}, e.domain))
				]
			}),
			/* @__PURE__ */ x("div", {
				className: "mt-4 flex justify-end",
				children: /* @__PURE__ */ x(ep, {
					type: "AWS",
					label: "AWS",
					status: "after boundary",
					relationCount: 1,
					state: "dimmed",
					onSelect: () => a("AWS")
				})
			}),
			/* @__PURE__ */ x("div", {
				className: "mt-5 flex flex-wrap gap-3",
				"aria-label": "Relationship legend",
				children: uf.map((e) => /* @__PURE__ */ x("span", {
					className: t("mw-meta border-l-2 pl-2 text-muted-foreground", e.className),
					children: e.label
				}, e.type))
			}),
			/* @__PURE__ */ x("div", {
				className: "mt-5 border-l-2 border-primary bg-background p-4",
				"aria-live": "polite",
				children: o ? /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ S("p", {
					className: t("mw-eyebrow", cf[o.domain].split(" ")[0]),
					children: [o.domain, " selected"]
				}), /* @__PURE__ */ S("p", {
					className: "mt-2 text-sm leading-6 text-muted-foreground",
					children: [
						o.description,
						" Provenance: ",
						o.source,
						". Verification state: ",
						o.verification,
						"."
					]
				})] }) : i === "CASE" ? /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ x("p", {
					className: "mw-eyebrow text-primary",
					children: "CASE selected"
				}), /* @__PURE__ */ S("p", {
					className: "mt-2 text-sm leading-6 text-muted-foreground",
					children: [
						"Aggregate correlation is ",
						n.toFixed(2),
						". It is not a factual or causal conclusion."
					]
				})] }) : /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ x("p", {
					className: "mw-eyebrow text-primary",
					children: "AWS selected"
				}), /* @__PURE__ */ x("p", {
					className: "mt-2 text-sm leading-6 text-muted-foreground",
					children: "AWS remains dimmed until the legal boundary. It is downstream of evidence reconstruction."
				})] })
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-6 border-t border-border pt-4",
				children: [/* @__PURE__ */ x("h4", {
					className: "mw-meta text-muted-foreground",
					children: "Text equivalent"
				}), /* @__PURE__ */ S("ul", {
					className: "mt-3 grid gap-2 text-sm leading-6",
					children: [
						e.map((e) => /* @__PURE__ */ S("li", {
							id: `correlation-${e.domain.toLowerCase()}`,
							className: "scroll-mt-24",
							children: [
								/* @__PURE__ */ x("strong", { children: e.domain }),
								" → CASE correlation / ",
								e.status,
								" / ",
								e.source,
								".",
								" ",
								e.domain === "PERSON" ? "Identity relation remains unresolved." : "Source relation remains independently inspectable."
							]
						}, e.domain)),
						/* @__PURE__ */ S("li", { children: [
							/* @__PURE__ */ x("strong", { children: "CASE" }),
							" → aggregate score ",
							n.toFixed(2),
							"; correlation is not causation."
						] }),
						/* @__PURE__ */ S("li", { children: [/* @__PURE__ */ x("strong", { children: "AWS" }), " → legal relation starts only after the evidence correlation boundary."] })
					]
				})]
			})
		]
	});
}
function ep({ type: e, label: n, status: r, relationCount: i = 0, state: a = "default", className: o, onSelect: s }) {
	return /* @__PURE__ */ S(E, {
		type: "button",
		className: t("flex min-h-11 min-w-11 flex-col items-center justify-center rounded-full border-2 bg-card p-2 text-center transition-[border-color,background-color,opacity] hover:border-foreground hover:bg-panel", cf[e], a === "selected" && "bg-panel ring-2 ring-foreground ring-offset-2 ring-offset-background", a === "dimmed" && "opacity-90", a === "unresolved" && "border-dashed", (o?.includes("absolute"), ""), o),
		"data-type": e.toLowerCase(),
		"data-state": a,
		"aria-pressed": a === "selected",
		"aria-label": `${e}: ${r}. ${i} relationships. Select relationship node.`,
		onClick: s,
		children: [
			/* @__PURE__ */ x("span", {
				className: "font-mono text-[10px] font-bold uppercase",
				children: n
			}),
			/* @__PURE__ */ x("span", {
				className: "mt-1 font-mono text-[10px] uppercase text-muted-foreground",
				children: r
			}),
			/* @__PURE__ */ S("span", {
				className: "sr-only",
				children: [i, " relationships"]
			})
		]
	});
}
// src/components/four-record-summary.tsx
var tp = [
	"STORY",
	"EVENT",
	"PERSON",
	"RGBL"
], np = {
	STORY: "text-rgbl-red-fg",
	EVENT: "text-rgbl-green-fg",
	PERSON: "text-warning",
	RGBL: "text-rgbl-blue-fg"
};
function rp({ records: e, compact: n = !1 }) {
	let r = w();
	return /* @__PURE__ */ S("section", {
		"aria-labelledby": r,
		children: [n ? /* @__PURE__ */ x("h3", {
			id: r,
			className: "sr-only",
			children: "Four correlated records"
		}) : /* @__PURE__ */ S("div", {
			className: "mb-4",
			children: [/* @__PURE__ */ x("p", {
				className: "mw-meta text-muted-foreground",
				children: "Four records / separate first"
			}), /* @__PURE__ */ x("h3", {
				id: r,
				className: "mt-1 text-xl font-semibold",
				children: "What survived the cross-check?"
			})]
		}), /* @__PURE__ */ x("div", {
			className: "rs-record-grid",
			children: tp.map((r) => {
				let i = e.find((e) => e.domain === r);
				return i ? /* @__PURE__ */ S("article", {
					id: `evidence-${i.domain.toLowerCase()}`,
					className: t("flex scroll-mt-24 flex-col border border-border bg-card", n ? "min-h-[92px] p-4" : "min-h-72 p-4"),
					"data-state": i.status === "partial" ? "partial" : "linked",
					children: [
						/* @__PURE__ */ S("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ x("span", {
								className: t("mw-eyebrow", np[i.domain]),
								children: i.domain
							}), /* @__PURE__ */ x(L, {
								variant: i.status,
								children: i.status
							})]
						}),
						n ? null : /* @__PURE__ */ x("p", {
							className: "mw-meta mt-4 text-muted-foreground",
							children: i.recordId
						}),
						/* @__PURE__ */ x("h4", {
							className: t("font-semibold leading-5", n ? "mt-3 text-sm" : "mt-2 text-base"),
							children: i.title
						}),
						n ? null : /* @__PURE__ */ x("p", {
							className: "mt-3 text-sm leading-6 text-muted-foreground",
							children: i.description
						}),
						n ? /* @__PURE__ */ x("p", {
							className: "mw-meta mt-auto pt-2 text-muted-foreground",
							children: i.verification
						}) : /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ S("dl", {
							className: "mw-meta mt-auto grid gap-1 border-t border-border pt-4 text-muted-foreground",
							children: [
								/* @__PURE__ */ S("div", {
									className: "flex justify-between gap-2",
									children: [/* @__PURE__ */ x("dt", { children: "Repo" }), /* @__PURE__ */ x("dd", {
										className: "text-right text-foreground",
										children: i.sourceRepo
									})]
								}),
								/* @__PURE__ */ S("div", {
									className: "flex justify-between gap-2",
									children: [/* @__PURE__ */ x("dt", { children: "Source" }), /* @__PURE__ */ x("dd", {
										className: "text-right text-foreground",
										children: i.source
									})]
								}),
								/* @__PURE__ */ S("div", {
									className: "flex justify-between gap-2",
									children: [/* @__PURE__ */ x("dt", { children: "Verify" }), /* @__PURE__ */ x("dd", {
										className: "text-right text-foreground",
										children: i.verification
									})]
								}),
								/* @__PURE__ */ S("div", {
									className: "flex justify-between gap-2",
									children: [/* @__PURE__ */ x("dt", { children: "Canonical" }), /* @__PURE__ */ x("dd", {
										className: "text-right text-foreground",
										children: i.canonicalStatus
									})]
								})
							]
						}), /* @__PURE__ */ x("a", {
							href: `#source-${i.domain.toLowerCase()}`,
							className: "mw-link mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] underline",
							children: "Inspect source trail →"
						})] })
					]
				}, i.domain) : /* @__PURE__ */ S("article", {
					className: t("flex flex-col border border-dashed border-border bg-card p-4 opacity-70", n ? "min-h-[92px]" : "min-h-44"),
					children: [/* @__PURE__ */ S("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ x("span", {
							className: t("mw-eyebrow", np[r]),
							children: r
						}), /* @__PURE__ */ x(L, {
							variant: "unresolved",
							children: "missing"
						})]
					}), /* @__PURE__ */ x("p", {
						className: "mt-4 text-sm text-muted-foreground",
						children: "No linked record yet."
					})]
				}, r);
			})
		})]
	});
}
// src/components/legal-status.tsx
var ip = {
	permitted: "verified",
	restricted: "restricted",
	prohibited: "prohibited",
	disputed: "disputed",
	unresolved: "unresolved"
};
function ap({ status: e, jurisdiction: t, review: n, prompt: r, basis: i = "fixture instruments only" }) {
	let a = w();
	return /* @__PURE__ */ S("section", {
		className: "border border-primary bg-card p-5",
		"aria-labelledby": a,
		children: [
			/* @__PURE__ */ x("div", {
				className: "h-0.5 w-full bg-primary",
				"aria-label": "AWS legal boundary",
				role: "separator"
			}),
			/* @__PURE__ */ x("p", {
				className: "mw-eyebrow mt-4 text-primary",
				children: "The boundary / AWS"
			}),
			/* @__PURE__ */ x("p", {
				className: "mw-meta mt-2 text-muted-foreground",
				children: "Angel With Shotgun · international law / regulation"
			}),
			/* @__PURE__ */ x("h3", {
				id: a,
				className: "mw-display mt-4 text-2xl font-bold",
				children: "Evidence asks what happened. Law asks what rule would apply."
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-3 text-sm leading-6 text-muted-foreground",
				children: r
			}),
			/* @__PURE__ */ S("dl", {
				className: "mt-5 grid gap-2 text-sm",
				children: [
					/* @__PURE__ */ S("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ x("dt", {
							className: "mw-meta text-muted-foreground",
							children: "Legal state"
						}), /* @__PURE__ */ x("dd", { children: /* @__PURE__ */ x(L, {
							variant: ip[e],
							children: e
						}) })]
					}),
					/* @__PURE__ */ S("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ x("dt", {
							className: "mw-meta text-muted-foreground",
							children: "Jurisdiction"
						}), /* @__PURE__ */ x("dd", { children: /* @__PURE__ */ x(L, {
							variant: "unresolved",
							children: t
						}) })]
					}),
					/* @__PURE__ */ S("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ x("dt", {
							className: "mw-meta text-muted-foreground",
							children: "Review"
						}), /* @__PURE__ */ x("dd", { children: /* @__PURE__ */ x(L, {
							variant: "info",
							children: n
						}) })]
					}),
					/* @__PURE__ */ S("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ x("dt", {
							className: "mw-meta text-muted-foreground",
							children: "Basis"
						}), /* @__PURE__ */ x("dd", { children: i })]
					})
				]
			}),
			/* @__PURE__ */ x("p", {
				className: "mw-meta mt-5 border-t border-border pt-4 text-muted-foreground",
				children: "Synthetic fixture / reference-only · cited source law and MoonWitness analysis remain separate · not a court judgment"
			})
		]
	});
}
// src/components/platform-admin.tsx
var op = {
	System: "System",
	Resource: "Resource",
	Account: "Account"
}, sp = P.navigation.map((e) => ({
	id: e.id,
	label: e.label,
	href: e.path,
	group: op[e.group],
	description: e.label + " / Platform administration contract.",
	shortcut: e.label.slice(0, 1).toUpperCase(),
	requiredPermission: e.permission
})), cp = P.commands.map((e) => ({
	label: e.label,
	href: e.path,
	shortcut: e.shortcut
})), lp = Array.from(new Set(P.navigation.map((e) => e.permission))), up = {
	allow: "verified",
	limited: "partial",
	read: "info",
	deny: "prohibited"
};
function dp({ currentRole: e }) {
	return /* @__PURE__ */ x("div", {
		className: "overflow-x-auto",
		children: /* @__PURE__ */ S("table", {
			className: "w-full min-w-[720px] border-collapse text-left",
			children: [/* @__PURE__ */ x("thead", { children: /* @__PURE__ */ S("tr", {
				className: "border-b border-border",
				children: [/* @__PURE__ */ x("th", {
					className: "p-3 mw-meta text-muted-foreground",
					children: "Capability"
				}), P.roles.map((t) => /* @__PURE__ */ S("th", {
					className: "p-3 mw-meta text-muted-foreground",
					children: [t.label, e === t.id ? " / CURRENT" : ""]
				}, t.id))]
			}) }), /* @__PURE__ */ x("tbody", { children: P.capabilities.map((e) => /* @__PURE__ */ S("tr", {
				className: "border-b border-border",
				children: [/* @__PURE__ */ x("th", {
					className: "p-4 text-sm",
					children: e.label
				}), P.roles.map((t) => {
					let n = e[t.id];
					return /* @__PURE__ */ x("td", {
						className: "p-4",
						children: /* @__PURE__ */ x(L, {
							variant: up[n],
							children: n
						})
					}, t.id);
				})]
			}, e.id)) })]
		})
	});
}
var em = {
	connected: "verified",
	degraded: "partial",
	offline: "prohibited",
	unconfigured: "neutral"
};
function tm({ state: e, detail: t }) {
	return /* @__PURE__ */ x("section", {
		className: "border border-border bg-card p-5",
		"data-platform-runtime": e,
		children: /* @__PURE__ */ S("div", {
			className: "flex flex-wrap items-start justify-between gap-4",
			children: [/* @__PURE__ */ S("div", { children: [
				/* @__PURE__ */ x("p", {
					className: "mw-meta text-primary",
					children: "IAM DATA PLANE"
				}),
				/* @__PURE__ */ x("h2", {
					className: "mt-2 text-lg font-bold",
					children: e === "connected" ? "Server authoritative." : "Fail closed."
				}),
				/* @__PURE__ */ x("p", {
					className: "mt-2 max-w-2xl text-sm text-muted-foreground",
					children: t ?? (e === "unconfigured" ? "No Platform backend is configured. Mutations must remain unavailable." : "Runtime state comes from the Platform API, not from baked UI fixtures.")
				})
			] }), /* @__PURE__ */ x(L, {
				variant: em[e],
				children: e
			})]
		})
	});
}
function nm({ runtime: e = [] }) {
	let t = new Map(e.map((e) => [e.id, e]));
	return /* @__PURE__ */ S("section", {
		className: "border border-border bg-card",
		children: [/* @__PURE__ */ x("div", {
			className: "border-b border-border p-4",
			children: /* @__PURE__ */ x("p", {
				className: "mw-meta text-muted-foreground",
				children: "SERVICE REGISTRY / RUNTIME"
			})
		}), P.serviceRegistry.map((e) => {
			let n = t.get(e.id) ?? {
				id: e.id,
				state: "unconfigured"
			};
			return /* @__PURE__ */ S("div", {
				className: "grid gap-3 border-b border-border p-4 sm:grid-cols-[1fr_180px_auto] sm:items-center",
				children: [
					/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("strong", {
						className: "text-sm",
						children: e.label
					}), /* @__PURE__ */ x("p", {
						className: "mt-1 font-mono text-[10px] text-muted-foreground",
						children: e.repository ?? e.kind
					})] }),
					/* @__PURE__ */ x("span", {
						className: "text-xs text-muted-foreground",
						children: n.detail ?? "Runtime status unavailable."
					}),
					/* @__PURE__ */ x(L, {
						variant: em[n.state],
						children: n.state
					})
				]
			}, e.id);
		})]
	});
}
function rm({ screen: e, alt: t, ...n }) {
	let r = m().replace(/\/+$/, "") + "/ui/v2/" + es[e], i = "/assets/ui/v2/" + es[e];
	return /* @__PURE__ */ x(f, {
		src: r,
		fallbackSrc: i,
		alt: t,
		...n
	});
}
// src/components/patterns/domain-patterns.tsx
function im({ page: e = 1, pages: t = 1, onPageChange: n }) {
	let r = N(), i = n ?? r.onPageChange;
	return /* @__PURE__ */ x(dn, {
		page: e,
		pages: t,
		onPageChange: i
	});
}
function am({ records: e }) {
	return /* @__PURE__ */ S("section", {
		"aria-labelledby": "evidence-grid-heading",
		children: [
			/* @__PURE__ */ S("div", {
				className: "mb-5",
				children: [/* @__PURE__ */ x("p", {
					className: "mw-meta text-muted-foreground",
					children: "Evidence grid"
				}), /* @__PURE__ */ x("h3", {
					id: "evidence-grid-heading",
					className: "mt-2 text-xl font-bold",
					children: "Inspect each record independently."
				})]
			}),
			/* @__PURE__ */ x(ud, { resultCount: e.length }),
			/* @__PURE__ */ x("div", {
				className: "mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4",
				children: e.map((e, t) => /* @__PURE__ */ x(nd, {
					domain: e.domain,
					recordId: e.recordId,
					repo: e.sourceRepo,
					claim: e.description,
					provenance: e.source,
					verification: e.verification,
					status: e.status,
					canonical: e.canonicalStatus === "canonical",
					selected: t === 1,
					flagged: e.domain === "PERSON",
					sourceHref: `#source-${e.domain.toLowerCase()}`
				}, e.domain))
			}),
			/* @__PURE__ */ x("div", {
				className: "mt-4 grid gap-4 lg:grid-cols-2",
				children: e.map((e) => /* @__PURE__ */ x(W, {
					id: `source-${e.domain.toLowerCase()}`,
					sourceId: e.source,
					title: e.title,
					excerpt: e.description,
					citation: e.recordId,
					provenance: `fixture/${e.domain.toLowerCase()}/0042/a`,
					verification: e.verification
				}, e.source))
			}),
			/* @__PURE__ */ x(im, {
				page: 1,
				pages: 1
			})
		]
	});
}
function om({ records: e, correlation: t }) {
	return /* @__PURE__ */ S("section", {
		className: "grid gap-4 lg:grid-cols-[1.15fr_.85fr]",
		"aria-label": "Correlation graph pattern",
		children: [/* @__PURE__ */ x(df, {
			records: e,
			score: t.score
		}), /* @__PURE__ */ x(of, { ...t })]
	});
}
function sm({ legal: e, sources: t }) {
	return /* @__PURE__ */ S("section", {
		"aria-label": "AWS legal summary",
		children: [/* @__PURE__ */ x(nf, {
			legalState: e.status,
			children: /* @__PURE__ */ x("p", {
				className: "text-sm font-semibold",
				children: "Cool. Now the law gets involved."
			})
		}), /* @__PURE__ */ S("div", {
			className: "mt-4 grid gap-4 lg:grid-cols-[.8fr_1.2fr]",
			children: [/* @__PURE__ */ x(ap, { ...e }), /* @__PURE__ */ x("div", {
				className: "grid gap-4",
				children: t.map((e) => /* @__PURE__ */ x(W, {
					id: `legal-${e.id.toLowerCase()}`,
					variant: "legal-instrument",
					sourceId: e.id,
					title: e.title,
					excerpt: e.excerpt,
					citation: e.id,
					provenance: e.locator,
					verification: "reference-only"
				}, e.id))
			})]
		})]
	});
}
function cm({ cases: e }) {
	return /* @__PURE__ */ S("section", {
		"aria-labelledby": "related-cases-heading",
		children: [
			/* @__PURE__ */ x("p", {
				className: "mw-meta text-muted-foreground",
				children: "Related cases"
			}),
			/* @__PURE__ */ x("h3", {
				id: "related-cases-heading",
				className: "mt-2 text-xl font-bold",
				children: "Similar trails, separate conclusions."
			}),
			/* @__PURE__ */ x("div", {
				className: "mt-4 grid gap-4 md:grid-cols-2",
				children: e.map((e) => /* @__PURE__ */ x(ef, {
					...e,
					variant: "compact"
				}, e.caseId))
			})
		]
	});
}
function lm({ header: e, evidence: t, correlation: n, legal: r, related: i, summary: a }) {
	return /* @__PURE__ */ S("div", {
		className: "grid gap-8",
		children: [
			e,
			a,
			t,
			n,
			r,
			i
		]
	});
}
function um({ repositories: e, onSyncAll: t, onInspect: n }) {
	let r = N(), i = t ?? r.onRepositorySyncAll, a = n ?? r.onRepositoryInspect;
	return /* @__PURE__ */ S("section", {
		"aria-labelledby": "repository-monitor-heading",
		children: [/* @__PURE__ */ S("div", {
			className: "flex flex-wrap items-end justify-between gap-3",
			children: [/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("p", {
				className: "mw-meta text-muted-foreground",
				children: "Repository monitor"
			}), /* @__PURE__ */ x("h3", {
				id: "repository-monitor-heading",
				className: "mt-2 text-lg font-bold",
				children: "Source-layer health"
			})] }), /* @__PURE__ */ S("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ x(L, {
					variant: "info",
					children: "job: idle"
				}), /* @__PURE__ */ x(E, {
					variant: "secondary",
					size: "sm",
					onClick: () => void i?.(),
					children: "Sync all"
				})]
			})]
		}), /* @__PURE__ */ x("div", {
			className: "mt-4 border border-border",
			children: e.map((e) => /* @__PURE__ */ x(cd, {
				repo: e.repo,
				status: e.status,
				queue: e.queue ?? 0,
				errors: e.errors ?? 0,
				action: /* @__PURE__ */ x(E, {
					variant: "ghost",
					size: "sm",
					onClick: () => void a?.(e.repo),
					children: "Inspect"
				})
			}, e.repo))
		})]
	});
}
function dm({ submission: e, onSelectAll: t, onRequestContext: n, onReject: r, onBulkRequestContext: i, onReturnSelected: a }) {
	let o = N();
	return /* @__PURE__ */ S("section", {
		"aria-labelledby": "moderation-queue-heading",
		children: [
			/* @__PURE__ */ S("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("p", {
					className: "mw-meta text-muted-foreground",
					children: "Moderation queue"
				}), /* @__PURE__ */ x("h3", {
					id: "moderation-queue-heading",
					className: "mt-2 text-lg font-bold",
					children: "Community submissions stay non-canonical until reviewed."
				})] }), /* @__PURE__ */ S("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ x(L, {
						variant: "neutral",
						children: "filter: needs context"
					}), /* @__PURE__ */ x(E, {
						variant: "ghost",
						size: "sm",
						onClick: () => void (t ?? o.onModerationSelectAll)?.(),
						children: "Select all"
					})]
				})]
			}),
			/* @__PURE__ */ x("div", {
				className: "mt-4",
				children: /* @__PURE__ */ x(od, {
					...e,
					canonicalEvidence: !1,
					source: "provenance incomplete",
					reviewer: "unassigned",
					reviewActions: /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ x(E, {
						variant: "destructive",
						size: "sm",
						onClick: () => void (n ?? o.onModerationRequestContext)?.(e.id),
						children: "Request context"
					}), /* @__PURE__ */ x(E, {
						variant: "secondary",
						size: "sm",
						onClick: () => void (r ?? o.onModerationReject)?.(e.id),
						children: "Reject"
					})] })
				})
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ x(E, {
					variant: "secondary",
					size: "sm",
					onClick: () => void (i ?? o.onModerationBulkRequestContext)?.(),
					children: "Bulk request context"
				}), /* @__PURE__ */ x(E, {
					variant: "ghost",
					size: "sm",
					onClick: () => void (a ?? o.onModerationReturnSelected)?.(),
					children: "Return selected"
				})]
			})
		]
	});
}
function eh({ question: e, moderatorNote: t, submission: n }) {
	return /* @__PURE__ */ S("section", {
		"aria-label": "Community case thread",
		className: "border border-border bg-card p-5",
		children: [
			/* @__PURE__ */ x(ad, {
				kind: "question",
				author: "Member",
				role: "member",
				timestamp: "05:14",
				body: e,
				replies: 1
			}),
			/* @__PURE__ */ x(ad, {
				kind: "moderator-note",
				author: "Moderator",
				role: "moderator",
				timestamp: "05:20",
				body: t,
				replies: 0
			}),
			/* @__PURE__ */ x("div", {
				className: "mt-5",
				children: /* @__PURE__ */ x(od, {
					...n,
					canonicalEvidence: !1,
					source: "provenance incomplete"
				})
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-5 grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ x(dd, { mode: "question" }), /* @__PURE__ */ x(dd, { mode: "context" })]
			})
		]
	});
}
function th({ entries: e }) {
	return /* @__PURE__ */ x(rf, {
		entries: e,
		filter: "all"
	});
}
function nh() {
	return /* @__PURE__ */ x(ud, {
		resultCount: 4,
		chips: [
			"All records",
			"Canonical",
			"Source-linked"
		]
	});
}
function rh({ children: e }) {
	return /* @__PURE__ */ x("section", {
		"aria-label": "Empty loading error pattern",
		children: e
	});
}
function ih({ onSubmit: e, onProvider: t } = {}) {
	let [n, r] = T("default"), [i, a] = T(!1), o = N(), s = e ?? o.onAuthSubmit, c = t ?? o.onAuthProvider;
	return /* @__PURE__ */ S("form", {
		"aria-label": "Sign in",
		onSubmit: async (e) => {
			e.preventDefault();
			let t = new FormData(e.currentTarget), n = {
				email: String(t.get("email") ?? ""),
				password: String(t.get("password") ?? ""),
				keepSignedIn: i
			};
			if (!s) r("loading");
			else {
				r("loading");
				try {
					await s(n), r("default");
				} catch {
					r("error");
				}
			}
		},
		children: [
			/* @__PURE__ */ x("p", {
				className: "mw-eyebrow text-primary",
				children: "Sign in"
			}),
			/* @__PURE__ */ x("h2", {
				className: "mt-3 text-2xl font-bold",
				children: "Your account, not your conclusion."
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-2 text-sm leading-6 text-muted-foreground",
				children: "Identity controls access. It never changes evidence status by itself."
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-8 grid gap-5",
				children: [
					/* @__PURE__ */ S(O, { children: [/* @__PURE__ */ x(A, {
						htmlFor: "auth-email",
						children: "Email"
					}), /* @__PURE__ */ x(D, {
						id: "auth-email",
						name: "email",
						type: "email",
						autoComplete: "email",
						placeholder: "you@example.com",
						required: !0
					})] }),
					/* @__PURE__ */ S(O, {
						"data-invalid": n === "error",
						children: [
							/* @__PURE__ */ x(A, {
								htmlFor: "auth-password",
								children: "Password"
							}),
							/* @__PURE__ */ x(D, {
								id: "auth-password",
								name: "password",
								type: "password",
								autoComplete: "current-password",
								"aria-invalid": n === "error",
								required: !0
							}),
							n === "error" ? /* @__PURE__ */ x(k, {
								role: "alert",
								children: "That credential pair was not accepted."
							}) : null
						]
					}),
					/* @__PURE__ */ S(O, {
						orientation: "horizontal",
						children: [/* @__PURE__ */ x(ln, {
							id: "auth-keep-signed-in",
							checked: i,
							onCheckedChange: (e) => a(e === !0)
						}), /* @__PURE__ */ S(un, { children: [/* @__PURE__ */ x(A, {
							htmlFor: "auth-keep-signed-in",
							children: "Keep me signed in"
						}), /* @__PURE__ */ x(k, { children: "Use only on a device you control." })] })]
					}),
					/* @__PURE__ */ x(E, {
						type: "submit",
						disabled: n === "loading",
						children: n === "loading" ? "Continuing…" : "Continue"
					}),
					/* @__PURE__ */ x(E, {
						type: "button",
						variant: "secondary",
						onClick: () => void c?.(),
						children: "Continue with provider"
					}),
					/* @__PURE__ */ x(E, {
						type: "button",
						className: "mw-link justify-start text-xs underline",
						onClick: () => r("error"),
						children: "Preview error state"
					})
				]
			}),
			/* @__PURE__ */ x("p", {
				className: "mw-meta mt-8 border-t border-border pt-4 text-muted-foreground",
				children: "By continuing you accept the community rules and evidence-integrity contract."
			})
		]
	});
}
// src/contracts/semantic-asset-map.ts
var ah = {
	story: "graph-node",
	claim: "graph-node",
	evidence: "evidence-source",
	source: "evidence-source",
	text: "graph-node",
	event: "event-node",
	person: "person-node",
	law: "law-node",
	case: "graph-node",
	location: "jurisdiction-zone"
}, oh = {
	dashboard: {
		required: [
			"dashboard",
			"data-viz",
			"graph-vector"
		],
		allowed: ["primitive", "specimen"]
	},
	cases: {
		required: [
			"evidence-media",
			"correlation-semantics",
			"evidence-integrity"
		],
		allowed: ["primitive", "specimen"]
	},
	platform: {
		required: [
			"architecture-diagram",
			"authorization-security",
			"theme-accessibility"
		],
		allowed: ["primitive", "specimen"]
	},
	auth: {
		required: ["authorization-security", "theme-accessibility"],
		allowed: ["primitive", "illustration"]
	}
};
function sh(e, t = c.acceptedMainCommit) {
	return `https://raw.githubusercontent.com/${c.repository}/${t}/moonwitness/semantic-primitives-pack/svg/${e}.svg`;
}
// src/components/workflow-strip.tsx
var ch = [
	{
		name: "Observe",
		target: "observe",
		copy: "Record before interpretation."
	},
	{
		name: "Trace",
		target: "trace",
		copy: "Keep provenance attached."
	},
	{
		name: "Reconstruct",
		target: "reconstruct",
		copy: "Relate fragments without forcing identity."
	},
	{
		name: "Weigh",
		target: "weigh",
		copy: "Expose dimensions, uncertainty, and contradiction."
	},
	{
		name: "Verify",
		target: "verify",
		copy: "Keep unresolved when evidence stops."
	}
];
function lh() {
	return /* @__PURE__ */ x("nav", {
		"aria-label": "MoonWitness method",
		className: "border-y border-border",
		children: /* @__PURE__ */ x("ol", {
			className: "grid sm:grid-cols-5",
			children: ch.map((e, t) => /* @__PURE__ */ x("li", {
				className: "border-b border-border last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0",
				children: /* @__PURE__ */ S("a", {
					href: `#${e.target}`,
					className: "flex min-h-28 flex-col justify-between gap-4 p-4 transition-colors hover:bg-muted",
					children: [/* @__PURE__ */ S("span", {
						className: "mw-eyebrow text-muted-foreground",
						children: [
							String(t + 1).padStart(2, "0"),
							" / ",
							e.name
						]
					}), /* @__PURE__ */ x("span", {
						className: "text-sm leading-5 text-foreground",
						children: e.copy
					})]
				})
			}, e.name))
		})
	});
}
// src/fixtures/mw0042.ts
var J = {
	caseId: "MW-0042",
	eyebrow: "GOLDEN CASE / DESIGN FIXTURE",
	title: "The Silent Flight",
	summary: "Four separate records appear to line up around one unexplained movement. Enough to investigate. Not enough to close.",
	status: "unresolved",
	updatedAt: "2026-09-08T05:30:00+07:00",
	tags: [
		"movement",
		"night",
		"identity",
		"source-text",
		"legal-boundary"
	],
	records: [
		{
			domain: "STORY",
			recordId: "STORY-0042-A",
			title: "A route nobody remembers taking",
			description: "A recurring account describes a silent departure, a missing interval, and a return before sunrise.",
			source: "SRC-STORY-0042-A",
			sourceRepo: "rocksoul-legend",
			canonicalStatus: "canonical",
			verification: "source-linked",
			status: "supported"
		},
		{
			domain: "EVENT",
			recordId: "EVENT-0042-A",
			title: "Movement recorded inside the missing interval",
			description: "A timestamped event record places an unidentified movement inside the same time window.",
			source: "SRC-EVENT-0042-A",
			sourceRepo: "rocksoul-event",
			canonicalStatus: "canonical",
			verification: "verified-fixture",
			status: "supported"
		},
		{
			domain: "PERSON",
			recordId: "PERSON-0042-A",
			title: "Identity match is incomplete",
			description: "Two attributes line up with the person record, but one key identity field remains unverified.",
			source: "SRC-PERSON-0042-A",
			sourceRepo: "rocksoul-superhero",
			canonicalStatus: "reference",
			verification: "partial",
			status: "partial"
		},
		{
			domain: "RGBL",
			recordId: "RGBL-0042-A",
			title: "The text preserves the same motif",
			description: "A source fragment contains a movement / silence / return motif. Semantic relation is present; causal relation is not established.",
			source: "SRC-RGBL-0042-A",
			sourceRepo: "rocksoul-rgbl",
			canonicalStatus: "canonical",
			verification: "source-linked",
			status: "supported"
		}
	],
	recordDetails: {
		STORY: {
			sourceType: "synthetic-archive-note",
			locator: "fixture/story/0042/a",
			independent: !0
		},
		EVENT: {
			temporal: {
				start: "02:14",
				end: "02:37",
				timezone: "LOCAL/FIXTURE"
			},
			sourceType: "synthetic-event-log",
			locator: "fixture/event/0042/a",
			independent: !0
		},
		PERSON: {
			matchDimensions: {
				role: !0,
				movement: !0,
				identity: !1
			},
			sourceType: "synthetic-person-record",
			locator: "fixture/person/0042/a",
			independent: !0
		},
		RGBL: {
			channels: {
				red: "movement",
				green: "return",
				blue: "night",
				light: "unresolved relation"
			},
			sourceType: "synthetic-text-fragment",
			locator: "fixture/rgbl/0042/a",
			independent: !0
		}
	},
	correlation: {
		score: .87,
		confidence: "medium-high",
		explanation: "The trails are starting to line up. That still doesn’t make them the same thing. Identity remains incomplete.",
		dimensions: [
			{
				label: "Temporal",
				value: .94
			},
			{
				label: "Motif",
				value: .89
			},
			{
				label: "Source independence",
				value: .91
			},
			{
				label: "Identity",
				value: .64,
				tone: "warning"
			}
		]
	},
	legal: {
		status: "disputed",
		jurisdiction: "UNRESOLVED / FIXTURE",
		review: "needs-legal-review",
		prompt: "Even if the movement happened as reconstructed, what authority or rule would apply?",
		basis: "LAW-FIX-01 / LAW-FIX-02 · reference-only",
		instruments: [{
			id: "LAW-FIX-01",
			title: "Synthetic Cross-Border Movement Instrument",
			type: "fixture-instrument",
			status: "reference-only",
			locator: "fixture/aws/0042/law-01"
		}, {
			id: "LAW-FIX-02",
			title: "Synthetic Protected-Passage Rule",
			type: "fixture-instrument",
			status: "reference-only",
			locator: "fixture/aws/0042/law-02"
		}],
		conclusion: "The fixture intentionally does not resolve jurisdiction. The legal layer demonstrates how MoonWitness separates evidence reconstruction from legal interpretation."
	},
	community: {
		following: 128,
		saved: 44,
		discussions: 17,
		submission: {
			id: "SUB-0042-01",
			state: "needs-context",
			title: "Possible second event trace",
			body: "Community member submitted an additional timestamp, but provenance is incomplete."
		}
	},
	repositories: [
		{
			repo: "rocksoul-legend",
			status: "online"
		},
		{
			repo: "rocksoul-event",
			status: "online"
		},
		{
			repo: "rocksoul-superhero",
			status: "degraded"
		},
		{
			repo: "rocksoul-rgbl",
			status: "online"
		},
		{
			repo: "rocksoul-aws",
			status: "online"
		}
	]
};
// src/screens/application-screens.tsx
function uh({ label: e, helper: t, id: n, ...r }) {
	return /* @__PURE__ */ S(O, { children: [/* @__PURE__ */ x(A, {
		htmlFor: n,
		children: e
	}), /* @__PURE__ */ S(un, { children: [/* @__PURE__ */ x(D, {
		id: n,
		...r
	}), t ? /* @__PURE__ */ x(k, { children: t }) : null] })] });
}
function dh({ label: e, id: t, helper: n, ...r }) {
	return /* @__PURE__ */ S(O, { children: [/* @__PURE__ */ x(A, {
		htmlFor: t,
		children: e
	}), /* @__PURE__ */ S(un, { children: [/* @__PURE__ */ x(ut, {
		id: t,
		...r
	}), n ? /* @__PURE__ */ x(k, { children: n }) : null] })] });
}
function eg({ label: e, id: t, description: n, ...r }) {
	return /* @__PURE__ */ S(O, {
		orientation: "horizontal",
		children: [/* @__PURE__ */ S(un, { children: [/* @__PURE__ */ x(A, {
			htmlFor: t,
			children: e
		}), n ? /* @__PURE__ */ x(k, { children: n }) : null] }), /* @__PURE__ */ x(er, {
			id: t,
			...r
		})]
	});
}
var tg = [
	{
		id: "N-1",
		title: "MW-0042 review changed",
		body: "Person identity remains incomplete.",
		state: "unread",
		variant: "review"
	},
	{
		id: "N-2",
		title: "New trace linked",
		body: "EVENT-0042-A received a source-linked trace.",
		state: "unread",
		variant: "case-update"
	},
	{
		id: "N-3",
		title: "RGBL source indexed",
		body: "A source fragment was indexed.",
		state: "unread",
		variant: "system"
	}
];
function Y({ activeResource: e, section: t, title: n, children: r, backendState: i = "online" }) {
	return /* @__PURE__ */ x(du, {
		activeResource: e,
		breadcrumbs: [{ label: t }, { label: n }],
		backendState: i,
		notifications: tg,
		children: /* @__PURE__ */ x("div", {
			className: "px-4 py-8 sm:px-8 lg:px-8",
			children: r
		})
	});
}
function ng() {
	return /* @__PURE__ */ S(Y, {
		activeResource: "dashboard",
		section: "HOME",
		title: "Dashboard",
		children: [
			/* @__PURE__ */ x("h1", {
				className: "mw-display text-4xl font-black uppercase",
				children: "Good morning, Rocksoul."
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-3 text-sm text-muted-foreground",
				children: "What changed, what needs attention, and what can wait."
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ x(K, {
						label: "Open cases",
						value: "42",
						context: "active investigations"
					}),
					/* @__PURE__ */ x(K, {
						label: "Review queue",
						value: "07",
						context: "needs context",
						tone: "warning"
					}),
					/* @__PURE__ */ x(K, {
						label: "Backend",
						value: "HEALTHY",
						context: "global service state",
						tone: "good"
					}),
					/* @__PURE__ */ x(K, {
						label: "Unread",
						value: "3",
						context: "notifications",
						tone: "critical"
					})
				]
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-8 grid gap-5 xl:grid-cols-[1.9fr_1fr]",
				children: [/* @__PURE__ */ S("section", {
					className: "border border-border bg-card",
					children: [/* @__PURE__ */ x("div", {
						className: "border-b border-border p-5",
						children: /* @__PURE__ */ x("h2", {
							className: "text-lg font-bold",
							children: "Recent activity"
						})
					}), [
						[
							"CASE MW-0042",
							"Person identity remains incomplete",
							"12m",
							"text-primary"
						],
						[
							"EVENT",
							"New trace linked to EVENT-0042-A",
							"43m",
							"text-success"
						],
						[
							"RGBL",
							"Source fragment indexed",
							"2h",
							"text-info"
						]
					].map(([e, t, n, r]) => /* @__PURE__ */ S("div", {
						className: "grid grid-cols-[130px_1fr_auto] gap-4 border-b border-border p-5 text-sm",
						children: [
							/* @__PURE__ */ x("span", {
								className: `mw-meta ${r}`,
								children: e
							}),
							/* @__PURE__ */ x("span", { children: t }),
							/* @__PURE__ */ x("span", {
								className: "mw-meta text-muted-foreground",
								children: n
							})
						]
					}, e))]
				}), /* @__PURE__ */ S("section", {
					className: "border border-border bg-card p-5",
					children: [
						/* @__PURE__ */ x("h2", {
							className: "text-lg font-bold",
							children: "Attention"
						}),
						/* @__PURE__ */ S("article", {
							className: "mt-5 border border-warning bg-background p-5",
							children: [/* @__PURE__ */ x("p", {
								className: "mw-meta text-warning",
								children: "Review"
							}), /* @__PURE__ */ x("p", {
								className: "mt-3 text-sm font-bold",
								children: "7 submissions need context"
							})]
						}),
						/* @__PURE__ */ S("article", {
							className: "mt-4 border border-primary bg-background p-5",
							children: [/* @__PURE__ */ x("p", {
								className: "mw-meta text-primary",
								children: "Legal"
							}), /* @__PURE__ */ x("p", {
								className: "mt-3 text-sm font-bold",
								children: "2 disputed boundaries"
							})]
						})
					]
				})]
			})
		]
	});
}
var rg = [
	{
		title: "INBOX",
		count: 5,
		tone: "neutral",
		id: "MW-0042",
		item: "Identity context",
		meta: "Person · blocker"
	},
	{
		title: "IN REVIEW",
		count: 3,
		tone: "info",
		id: "SUB-0042-01",
		item: "Possible second trace",
		meta: "Needs context"
	},
	{
		title: "BLOCKED",
		count: 2,
		tone: "partial",
		id: "AWS-0042",
		item: "Jurisdiction unresolved",
		meta: "Legal review"
	},
	{
		title: "DONE",
		count: 12,
		tone: "verified",
		id: "EVENT-0042-A",
		item: "Timestamp verified",
		meta: "Source linked"
	}
];
function ig({ actions: e } = {}) {
	return /* @__PURE__ */ S(Y, {
		activeResource: "kanban",
		section: "WORK",
		title: "Kanban",
		children: [
			/* @__PURE__ */ x("h1", {
				className: "mw-display text-4xl font-black uppercase",
				children: "Review workflow"
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-3 text-sm text-muted-foreground",
				children: "Move work, not evidence. Status changes are audited."
			}),
			/* @__PURE__ */ x("div", {
				className: "mt-10 grid gap-4 xl:grid-cols-4",
				children: rg.map((t) => /* @__PURE__ */ S("section", {
					className: "min-h-135 border border-border bg-panel p-4",
					children: [/* @__PURE__ */ S("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ S("h2", {
							className: "mw-meta",
							children: [
								t.title,
								" / ",
								t.count
							]
						}), /* @__PURE__ */ x(L, {
							variant: t.tone,
							children: t.count
						})]
					}), /* @__PURE__ */ S("article", {
						className: "mt-5 border border-border bg-background p-4",
						children: [
							/* @__PURE__ */ x("p", {
								className: "mw-meta text-primary",
								children: t.id
							}),
							/* @__PURE__ */ x("p", {
								className: "mt-3 text-sm font-bold",
								children: t.item
							}),
							/* @__PURE__ */ x("p", {
								className: "mw-meta mt-3 text-muted-foreground",
								children: t.meta
							}),
							/* @__PURE__ */ x(E, {
								className: "mt-4",
								size: "sm",
								variant: "ghost",
								onClick: () => void e?.onKanbanMove?.({
									itemId: t.id,
									from: t.title,
									to: t.title === "DONE" ? "DONE" : "IN REVIEW"
								}),
								children: "Move next"
							})
						]
					})]
				}, t.title))
			})
		]
	});
}
function ag({ actions: e } = {}) {
	return /* @__PURE__ */ S(Y, {
		activeResource: "calendar",
		section: "WORK",
		title: "Calendar",
		children: [
			/* @__PURE__ */ x("h1", {
				className: "mw-display text-4xl font-black uppercase",
				children: "September 2026"
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-3 text-sm text-muted-foreground",
				children: "Reviews, releases, and research checkpoints."
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-8 grid grid-cols-7 border border-border bg-card",
				children: [[
					"MON",
					"TUE",
					"WED",
					"THU",
					"FRI",
					"SAT",
					"SUN"
				].map((e) => /* @__PURE__ */ x("div", {
					className: "border-b border-r border-border p-3 text-center mw-meta text-muted-foreground",
					children: e
				}, e)), Array.from({ length: 35 }).map((t, n) => {
					let r = n + 1;
					return /* @__PURE__ */ S("div", {
						className: "min-h-28 border-b border-r border-border p-2",
						children: [/* @__PURE__ */ x("span", {
							className: "mw-meta text-muted-foreground",
							children: r <= 30 ? r : ""
						}), r === 8 ? /* @__PURE__ */ S("div", {
							className: "mt-2 grid gap-1",
							children: [
								/* @__PURE__ */ x(E, {
									type: "button",
									className: "border-l-2 border-primary bg-panel p-2 text-left text-xs",
									onClick: () => void e?.onCalendarEventSelect?.({
										id: "mw-0042-review",
										title: "MW-0042 REVIEW",
										date: "2026-09-08"
									}),
									children: "MW-0042 REVIEW"
								}),
								/* @__PURE__ */ x(E, {
									type: "button",
									className: "border-l-2 border-success bg-panel p-2 text-left text-xs",
									onClick: () => void e?.onCalendarEventSelect?.({
										id: "source-sync",
										title: "SOURCE SYNC",
										date: "2026-09-08"
									}),
									children: "SOURCE SYNC"
								}),
								/* @__PURE__ */ x(E, {
									type: "button",
									className: "border-l-2 border-info bg-panel p-2 text-left text-xs",
									onClick: () => void e?.onCalendarEventSelect?.({
										id: "release-gate",
										title: "RELEASE GATE",
										date: "2026-09-08"
									}),
									children: "RELEASE GATE"
								})
							]
						}) : null]
					}, r);
				})]
			})
		]
	});
}
function og({ actions: e } = {}) {
	let [t, n] = T("# mw-0042"), [r, i] = T("");
	return /* @__PURE__ */ S(Y, {
		activeResource: "chat",
		section: "WORK",
		title: "Chat",
		children: [/* @__PURE__ */ x("h1", {
			className: "mw-display text-4xl font-black uppercase",
			children: "Case conversations"
		}), /* @__PURE__ */ S("div", {
			className: "mt-8 grid min-h-160 gap-5 lg:grid-cols-[280px_1fr]",
			children: [/* @__PURE__ */ S("aside", {
				className: "border border-border bg-panel p-4",
				children: [/* @__PURE__ */ x("p", {
					className: "mw-meta text-muted-foreground",
					children: "Channels"
				}), [
					"# mw-0042",
					"# research",
					"# legal-review"
				].map((e, r) => /* @__PURE__ */ S(E, {
					type: "button",
					variant: "ghost",
					onClick: () => n(e),
					className: `mw-link mt-2 w-full px-3 text-left text-sm ${t === e ? "bg-card font-bold text-primary" : "text-muted-foreground"}`,
					children: [e, r === 0 ? /* @__PURE__ */ x(L, {
						variant: "info",
						children: "3"
					}) : null]
				}, e))]
			}), /* @__PURE__ */ S("section", {
				className: "flex flex-col border border-border bg-card",
				children: [
					/* @__PURE__ */ x("div", {
						className: "border-b border-border p-4",
						children: /* @__PURE__ */ x("strong", { children: t })
					}),
					/* @__PURE__ */ S("div", {
						className: "flex-1 space-y-6 p-5",
						children: [/* @__PURE__ */ S("article", { children: [/* @__PURE__ */ x("strong", {
							className: "text-sm",
							children: "Rocksoul"
						}), /* @__PURE__ */ x("p", {
							className: "mt-2 text-sm",
							children: "Identity match is still the blocker."
						})] }), /* @__PURE__ */ S("article", { children: [/* @__PURE__ */ x("strong", {
							className: "text-sm",
							children: "Mira"
						}), /* @__PURE__ */ x("p", {
							className: "mt-2 text-sm",
							children: "I linked the source fragment. Provenance is complete."
						})] })]
					}),
					/* @__PURE__ */ S("form", {
						className: "border-t border-border p-4",
						onSubmit: (n) => {
							n.preventDefault(), r.trim() && (e?.onChatSend?.({
								channel: t,
								message: r.trim()
							}), i(""));
						},
						children: [/* @__PURE__ */ x(dh, {
							id: "chat-message",
							label: `Message ${t}…`,
							value: r,
							onChange: (e) => i(e.currentTarget.value),
							maxLength: 800,
							placeholder: `Message ${t}…`
						}), /* @__PURE__ */ x("div", {
							className: "mt-3 flex justify-end",
							children: /* @__PURE__ */ x(E, {
								type: "submit",
								disabled: !r.trim(),
								children: "Send"
							})
						})]
					})
				]
			})]
		})]
	});
}
function sg({ actions: e } = {}) {
	let [t, n] = T("");
	return /* @__PURE__ */ S(Y, {
		activeResource: "ai",
		section: "WORK",
		title: "AI Workspace",
		children: [
			/* @__PURE__ */ x("h1", {
				className: "mw-display text-4xl font-black uppercase",
				children: "AI Workspace"
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-3 text-sm text-muted-foreground",
				children: "Ask across records. Keep citations visible. Never collapse uncertainty."
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-8 grid gap-5 xl:grid-cols-[1.35fr_.65fr]",
				children: [/* @__PURE__ */ S("section", {
					className: "flex min-h-155 flex-col border border-border bg-card p-5",
					children: [
						/* @__PURE__ */ x("p", {
							className: "mw-meta text-muted-foreground",
							children: "Conversation"
						}),
						/* @__PURE__ */ S("article", {
							className: "mt-6 border-l-2 border-info pl-4",
							children: [/* @__PURE__ */ x("p", {
								className: "mw-meta text-info",
								children: "You"
							}), /* @__PURE__ */ x("p", {
								className: "mt-2 text-sm",
								children: "Why is MW-0042 still unresolved?"
							})]
						}),
						/* @__PURE__ */ S("article", {
							className: "mt-6 border-l-2 border-primary pl-4",
							children: [
								/* @__PURE__ */ x("p", {
									className: "mw-meta text-primary",
									children: "MoonWitness AI"
								}),
								/* @__PURE__ */ x("p", {
									className: "mt-2 text-sm leading-7",
									children: "Temporal and motif signals are strong, but identity remains partial."
								}),
								/* @__PURE__ */ x("p", {
									className: "mt-2 text-sm leading-7",
									children: "The legal layer also has unresolved jurisdiction."
								}),
								/* @__PURE__ */ S("div", {
									className: "mt-5 border-t border-border pt-4",
									children: [/* @__PURE__ */ x("p", {
										className: "mw-meta text-muted-foreground",
										children: "Citations"
									}), /* @__PURE__ */ x("p", {
										className: "mt-2 font-mono text-xs",
										children: "EVENT-0042-A · PERSON-0042-A · AWS-0042-A"
									})]
								}),
								/* @__PURE__ */ x("p", {
									className: "mw-meta mt-5 border-l-2 border-warning pl-3 text-warning",
									children: "Correlation supports investigation, not closure."
								})
							]
						}),
						/* @__PURE__ */ S("form", {
							className: "mt-auto border-t border-border pt-4",
							onSubmit: (r) => {
								r.preventDefault(), t.trim() && (e?.onAIAsk?.({
									caseId: "MW-0042",
									prompt: t.trim()
								}), n(""));
							},
							children: [/* @__PURE__ */ x(dh, {
								id: "ai-prompt",
								label: "Ask with case context…",
								value: t,
								onChange: (e) => n(e.currentTarget.value),
								maxLength: 1200,
								placeholder: "Ask with case context…"
							}), /* @__PURE__ */ x(E, {
								className: "mt-3",
								type: "submit",
								disabled: !t.trim(),
								children: "Ask"
							})]
						})
					]
				}), /* @__PURE__ */ S("aside", {
					className: "border border-border bg-panel p-5",
					children: [/* @__PURE__ */ x("p", {
						className: "mw-meta text-muted-foreground",
						children: "Context"
					}), /* @__PURE__ */ S("dl", {
						className: "mt-5 grid gap-5 text-sm",
						children: [
							/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("dt", {
								className: "mw-meta text-muted-foreground",
								children: "Case"
							}), /* @__PURE__ */ x("dd", {
								className: "mt-2 font-bold",
								children: "MW-0042 / The Silent Flight"
							})] }),
							/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("dt", {
								className: "mw-meta text-muted-foreground",
								children: "Sources"
							}), /* @__PURE__ */ x("dd", {
								className: "mt-2",
								children: "4 canonical records"
							})] }),
							/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("dt", {
								className: "mw-meta text-muted-foreground",
								children: "Legal"
							}), /* @__PURE__ */ x("dd", {
								className: "mt-2",
								children: "2 legal instruments"
							})] }),
							/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("dt", {
								className: "mw-meta text-muted-foreground",
								children: "Community"
							}), /* @__PURE__ */ x("dd", {
								className: "mt-2",
								children: "17 discussions"
							})] })
						]
					})]
				})]
			})
		]
	});
}
var cg = {
	case: "READ / WRITE",
	event: "READ / WRITE",
	person: "READ / REVIEW",
	rgbl: "READ / WRITE",
	aws: "REVIEWER+",
	perspective: "READ / ANALYZE",
	correlation: "READ / ANALYZE"
};
function lg() {
	return /* @__PURE__ */ S(Y, {
		activeResource: "resources",
		section: "DATA",
		title: "Resources",
		children: [
			/* @__PURE__ */ x("h1", {
				className: "mw-display text-4xl font-black uppercase",
				children: "Resource navigation"
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-3 text-sm text-muted-foreground",
				children: "AutoMenu-driven. Routes are generated from resource descriptors and permissions."
			}),
			/* @__PURE__ */ S("section", {
				className: "mt-8 border border-border bg-card p-5",
				children: [/* @__PURE__ */ x("p", {
					className: "mw-meta text-primary",
					children: "Auto Menu"
				}), /* @__PURE__ */ x("div", {
					className: "mt-5 overflow-x-auto",
					children: /* @__PURE__ */ S("table", {
						className: "w-full min-w-170 border-collapse text-left",
						children: [/* @__PURE__ */ x("thead", { children: /* @__PURE__ */ x("tr", {
							className: "border-b border-border",
							children: [
								"Resource",
								"Route",
								"Repository",
								"Access"
							].map((e) => /* @__PURE__ */ x("th", {
								className: "p-3 mw-meta text-muted-foreground",
								children: e
							}, e))
						}) }), /* @__PURE__ */ x("tbody", { children: tu.map((e) => /* @__PURE__ */ S("tr", {
							className: "border-b border-border",
							children: [
								/* @__PURE__ */ x("th", {
									className: "p-4 text-sm",
									children: e.label
								}),
								/* @__PURE__ */ x("td", {
									className: "p-4 font-mono text-xs",
									children: e.path
								}),
								/* @__PURE__ */ x("td", {
									className: "p-4 font-mono text-xs text-muted-foreground",
									children: e.repo
								}),
								/* @__PURE__ */ x("td", {
									className: "p-4",
									children: /* @__PURE__ */ x(L, {
										variant: e.resource === "aws" ? "partial" : e.resource === "correlation" || e.resource === "perspective" ? "info" : "verified",
										children: cg[e.resource]
									})
								})
							]
						}, e.resource)) })]
					})
				})]
			}),
			/* @__PURE__ */ x("p", {
				className: "mw-meta mt-6 border-l-2 border-primary pl-4 text-muted-foreground",
				children: "RULE / If a resource is registered and allowed, AutoMenu exposes it. No hand-maintained duplicate nav."
			})
		]
	});
}
function ug({ actions: e } = {}) {
	let [t, n] = T("Profile"), [r, i] = T("Rocksoul");
	return /* @__PURE__ */ S(Y, {
		activeResource: "settings",
		section: "ACCOUNT",
		title: "Profile / Settings",
		children: [/* @__PURE__ */ x("h1", {
			className: "mw-display text-4xl font-black uppercase",
			children: "Profile & Settings"
		}), /* @__PURE__ */ S("div", {
			className: "mt-8 grid gap-5 lg:grid-cols-[330px_1fr]",
			children: [/* @__PURE__ */ S("aside", {
				className: "border border-border bg-card p-6",
				children: [/* @__PURE__ */ S("div", {
					className: "flex items-center gap-4 border-b border-border pb-6",
					children: [/* @__PURE__ */ x("span", {
						className: "flex size-16 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground",
						children: "RS"
					}), /* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("strong", { children: "Rocksoul" }), /* @__PURE__ */ x("p", {
						className: "mw-meta mt-1 text-muted-foreground",
						children: "researcher"
					})] })]
				}), /* @__PURE__ */ x("nav", {
					className: "mt-5 grid",
					children: [
						"Profile",
						"Appearance",
						"Notifications",
						"Security",
						"API / Integrations"
					].map((e) => /* @__PURE__ */ x(E, {
						type: "button",
						variant: "ghost",
						onClick: () => n(e),
						className: `mw-link w-full px-3 text-left text-sm ${t === e ? "font-bold text-primary" : "text-muted-foreground"}`,
						children: e
					}, e))
				})]
			}), /* @__PURE__ */ S("section", {
				className: "border border-border bg-card p-6",
				children: [
					/* @__PURE__ */ x("h2", {
						className: "text-xl font-bold",
						children: t
					}),
					t === "Profile" ? /* @__PURE__ */ S("div", {
						className: "mt-6 grid max-w-xl gap-5",
						children: [
							/* @__PURE__ */ x(uh, {
								id: "profile-display-name",
								label: "Display name",
								value: r,
								onChange: (e) => i(e.currentTarget.value)
							}),
							/* @__PURE__ */ x(uh, {
								id: "profile-role",
								label: "Role",
								readOnly: !0,
								value: "researcher"
							}),
							/* @__PURE__ */ x(E, {
								onClick: () => void e?.onSaveProfile?.({ displayName: r }),
								children: "Save profile"
							})
						]
					}) : null,
					t === "Appearance" ? /* @__PURE__ */ S("div", {
						className: "mt-6",
						children: [/* @__PURE__ */ x("p", {
							className: "mw-meta text-muted-foreground",
							children: "Theme / Light · Dark · System"
						}), /* @__PURE__ */ x("div", {
							className: "mt-4",
							children: /* @__PURE__ */ x(B, {})
						})]
					}) : null,
					t === "Notifications" ? /* @__PURE__ */ S("div", {
						className: "mt-6 max-w-xl",
						children: [/* @__PURE__ */ x(eg, {
							id: "notifications-case-updates",
							label: "Case updates",
							defaultChecked: !0
						}), /* @__PURE__ */ x(eg, {
							id: "notifications-mentions",
							label: "Mentions and review assignments",
							defaultChecked: !0
						})]
					}) : null,
					t === "Security" ? /* @__PURE__ */ S("div", {
						className: "mt-6 grid max-w-xl gap-4",
						children: [/* @__PURE__ */ x(uh, {
							id: "security-current-session",
							label: "Current session",
							readOnly: !0,
							value: "Current browser / fixture"
						}), /* @__PURE__ */ x(E, {
							variant: "destructive",
							onClick: () => void e?.onSignOutOtherSessions?.(),
							children: "Sign out other sessions"
						})]
					}) : null,
					t === "API / Integrations" ? /* @__PURE__ */ S("div", {
						className: "mt-6 grid max-w-xl gap-4",
						children: [/* @__PURE__ */ x(q, { state: "empty" }), /* @__PURE__ */ x(E, {
							variant: "secondary",
							onClick: () => void e?.onAddIntegration?.(),
							children: "Add integration"
						})]
					}) : null
				]
			})]
		})]
	});
}
function dg({ actions: e } = {}) {
	return /* @__PURE__ */ S(Y, {
		activeResource: "settings",
		section: "SECURITY",
		title: "Authorization UX",
		children: [
			/* @__PURE__ */ x("h1", {
				className: "mw-display text-4xl font-black uppercase",
				children: "Authorization UX"
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-3 text-sm text-muted-foreground",
				children: "Permissions are explained before actions fail."
			}),
			/* @__PURE__ */ S("section", {
				className: "mt-8 border border-border bg-card p-6",
				children: [
					/* @__PURE__ */ x("h2", {
						className: "text-lg font-bold",
						children: "Role: Researcher"
					}),
					/* @__PURE__ */ x("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "Can inspect and review evidence. Cannot publish legal decisions."
					}),
					/* @__PURE__ */ S("div", {
						className: "mt-8 grid gap-8 xl:grid-cols-[1.1fr_.7fr]",
						children: [/* @__PURE__ */ S("div", {
							className: "grid",
							children: [/* @__PURE__ */ S("div", {
								className: "grid grid-cols-[1fr_180px] border-b border-border py-3 mw-meta text-muted-foreground",
								children: [/* @__PURE__ */ x("span", { children: "Capability" }), /* @__PURE__ */ x("span", { children: "Access" })]
							}), [
								[
									"View canonical records",
									"ALLOWED",
									"verified"
								],
								[
									"Request context",
									"ALLOWED",
									"verified"
								],
								[
									"Resolve identity blocker",
									"REQUIRES EVIDENCE",
									"partial"
								],
								[
									"Publish legal conclusion",
									"LEGAL REVIEWER+",
									"prohibited"
								]
							].map(([e, t, n]) => /* @__PURE__ */ S("div", {
								className: "grid grid-cols-[1fr_180px] items-center border-b border-border py-4 text-sm",
								children: [/* @__PURE__ */ x("span", { children: e }), /* @__PURE__ */ x(L, {
									variant: n,
									children: t
								})]
							}, e))]
						}), /* @__PURE__ */ S("div", {
							className: "border border-primary bg-background p-6",
							children: [
								/* @__PURE__ */ x("p", {
									className: "mw-meta text-primary",
									children: "Action blocked"
								}),
								/* @__PURE__ */ x("h3", {
									className: "mt-4 text-lg font-bold",
									children: "You can’t publish this decision."
								}),
								/* @__PURE__ */ x("p", {
									className: "mt-3 text-sm text-muted-foreground",
									children: "Legal Reviewer or Admin is required."
								}),
								/* @__PURE__ */ x(E, {
									className: "mt-6",
									variant: "destructive",
									onClick: () => void e?.onRequestAccess?.({
										permission: "legal:publish",
										currentRole: "researcher"
									}),
									children: "Request access"
								})
							]
						})]
					})
				]
			})
		]
	});
}
function e_() {
	return /* @__PURE__ */ S(Y, {
		activeResource: "dashboard",
		section: "SYSTEM",
		title: "System States",
		backendState: "offline",
		children: [
			/* @__PURE__ */ x("h1", {
				className: "mw-display text-4xl font-black uppercase",
				children: "Error / Empty / Loading / Offline / Forbidden"
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-3 text-sm text-muted-foreground",
				children: "One recovery language across every resource."
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-8 grid gap-4 lg:grid-cols-2 xl:grid-cols-5",
				children: [
					/* @__PURE__ */ x(q, {
						state: "error",
						traceId: "TRACE-0042-QUERY"
					}),
					/* @__PURE__ */ x(q, { state: "empty" }),
					/* @__PURE__ */ x(q, { state: "loading" }),
					/* @__PURE__ */ x(q, {
						state: "offline",
						lastKnownState: "42 cases cached at 05:32"
					}),
					/* @__PURE__ */ x(q, {
						state: "forbidden",
						requiredPermission: "legal:publish",
						currentRole: "researcher"
					})
				]
			})
		]
	});
}
function t_() {
	return /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ x(ng, {}), /* @__PURE__ */ x(lu, {
		open: !0,
		onClose: () => void 0,
		resources: V,
		permissions: H
	})] });
}
function n_() {
	return /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ x(ng, {}), /* @__PURE__ */ x(ou, {
		open: !0,
		onClose: () => void 0,
		notifications: tg
	})] });
}
var X = {
	schemaVersion: 1,
	domain: "LAW",
	repository: "rocksoul-aws",
	principle: "LEGAL TEXT ≠ APPLICABLE LAW",
	legalResultStates: [
		{
			id: "permitted",
			label: "PERMITTED",
			meaning: "The reviewed rule permits the conduct within the established scope."
		},
		{
			id: "restricted",
			label: "RESTRICTED",
			meaning: "The reviewed rule permits the conduct only subject to conditions or limits."
		},
		{
			id: "prohibited",
			label: "PROHIBITED",
			meaning: "The reviewed rule prohibits the conduct within the established scope."
		},
		{
			id: "disputed",
			label: "DISPUTED",
			meaning: "Competing legal positions remain materially unresolved."
		},
		{
			id: "unresolved",
			label: "UNRESOLVED",
			meaning: "The record is insufficient for a reviewed legal result."
		}
	],
	applicabilityAxes: [
		{
			id: "temporal",
			label: "Temporal",
			question: "Was the instrument or rule in force at the relevant time?"
		},
		{
			id: "territorial",
			label: "Territorial",
			question: "Did the rule extend to the relevant place, conduct, forum, or effects?"
		},
		{
			id: "personal",
			label: "Personal",
			question: "Was the actor, entity, State, organization, vessel, or protected class within scope?"
		},
		{
			id: "subject-matter",
			label: "Subject-matter",
			question: "Did the rule govern the type of conduct, object, offense, right, or obligation at issue?"
		}
	],
	reviewPipeline: [
		{
			id: "source",
			label: "SOURCE",
			description: "Acquire official or attributable legal text with provenance."
		},
		{
			id: "authority",
			label: "AUTHORITY",
			description: "Establish hierarchy, status, jurisdiction, and binding or persuasive weight."
		},
		{
			id: "applicability",
			label: "APPLICABILITY",
			description: "Evaluate temporal, territorial, personal, and subject-matter scope."
		},
		{
			id: "claims",
			label: "COMPETING CLAIMS",
			description: "Preserve exceptions, defenses, conflicts, interpretations, and uncertainty."
		},
		{
			id: "review",
			label: "HUMAN REVIEW",
			description: "Approve an explainable result without bypassing evidence or provenance."
		}
	],
	guardrails: [
		"legal text presence does not establish applicability",
		"authority does not imply universal scope",
		"source discovery does not produce an automatic verdict",
		"observability is operational metadata, not legal evidence",
		"reviewed legal analysis remains distinct from Mizan and evidence reconstruction"
	]
}, r_ = X, i_ = X.legalResultStates, a_ = X.applicabilityAxes, o_ = X.reviewPipeline, s_ = X.guardrails;
function c_(e) {
	return X.legalResultStates.find((t) => t.id === e);
}
function l_(e) {
	return X.applicabilityAxes.find((t) => t.id === e);
}
// src/components/legal-applicability-matrix.tsx
var u_ = {
	supported: "verified",
	"not-supported": "restricted",
	disputed: "disputed",
	unresolved: "unresolved"
}, d_ = {
	permitted: "verified",
	restricted: "restricted",
	prohibited: "prohibited",
	disputed: "disputed",
	unresolved: "unresolved"
};
function e1({ assessments: e = [], className: n, title: r = "Legal applicability matrix", description: i = "Applicability is assessed across independent temporal, territorial, personal, and subject-matter axes. Axis state is not itself a legal verdict.", showVocabulary: a = !0, showPipeline: o = !0 }) {
	let s = w(), c = w();
	return /* @__PURE__ */ S("section", {
		className: t("border border-primary bg-card p-5", n),
		"aria-labelledby": s,
		"aria-describedby": c,
		children: [
			/* @__PURE__ */ S("div", {
				className: "flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4",
				children: [/* @__PURE__ */ S("div", { children: [
					/* @__PURE__ */ x("p", {
						className: "mw-eyebrow text-primary",
						children: "LAW / applicability"
					}),
					/* @__PURE__ */ x("h3", {
						id: s,
						className: "mw-display mt-2 text-2xl font-black uppercase",
						children: r
					}),
					/* @__PURE__ */ x("p", {
						id: c,
						className: "mt-2 max-w-3xl text-sm leading-6 text-muted-foreground",
						children: i
					})
				] }), /* @__PURE__ */ x(L, {
					variant: "unresolved",
					children: r_.principle
				})]
			}),
			/* @__PURE__ */ x("div", {
				className: "mt-5 grid gap-3 md:grid-cols-2",
				role: "list",
				"aria-label": "Applicability axes",
				children: a_.map((t) => {
					let n = function(e, t) {
						return e.find((e) => e.axisId === t) ?? {
							axisId: t,
							state: "unresolved",
							basis: "Not assessed."
						};
					}(e, t.id);
					return /* @__PURE__ */ S("article", {
						role: "listitem",
						className: "border border-border bg-background p-4",
						"data-axis": t.id,
						children: [
							/* @__PURE__ */ S("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("p", {
									className: "mw-meta text-primary",
									children: t.id
								}), /* @__PURE__ */ x("h4", {
									className: "mt-1 font-bold text-foreground",
									children: t.label
								})] }), /* @__PURE__ */ x(L, {
									variant: u_[n.state],
									children: n.state
								})]
							}),
							/* @__PURE__ */ x("p", {
								className: "mt-3 text-sm leading-6 text-muted-foreground",
								children: t.question
							}),
							/* @__PURE__ */ S("div", {
								className: "mt-4 border-t border-border pt-3",
								children: [
									/* @__PURE__ */ x("p", {
										className: "mw-meta text-muted-foreground",
										children: "Basis"
									}),
									/* @__PURE__ */ x("p", {
										className: "mt-1 text-sm text-foreground",
										children: n.basis ?? "Not assessed."
									}),
									n.sourceRefs?.length ? /* @__PURE__ */ S("p", {
										className: "mt-2 font-mono text-[11px] text-muted-foreground",
										children: ["Sources: ", n.sourceRefs.join(" · ")]
									}) : null
								]
							})
						]
					}, t.id);
				})
			}),
			a ? /* @__PURE__ */ S("div", {
				className: "mt-5 border-t border-border pt-4",
				children: [
					/* @__PURE__ */ x("p", {
						className: "mw-meta text-muted-foreground",
						children: "Reviewed result vocabulary"
					}),
					/* @__PURE__ */ x("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: i_.map((e) => /* @__PURE__ */ x(L, {
							variant: d_[e.id] ?? "neutral",
							children: e.label
						}, e.id))
					}),
					/* @__PURE__ */ x("p", {
						className: "mt-3 text-xs leading-5 text-muted-foreground",
						children: "Result vocabulary is available only after source, authority, applicability, competing claims, and review remain inspectable."
					})
				]
			}) : null,
			o ? /* @__PURE__ */ x("ol", {
				className: "mt-5 grid gap-2 border-t border-border pt-4 lg:grid-cols-5",
				"aria-label": "Legal review pipeline",
				children: o_.map((e, t) => /* @__PURE__ */ S("li", {
					className: "relative border border-border bg-background p-3",
					children: [
						/* @__PURE__ */ x("p", {
							className: "mw-meta text-primary",
							children: String(t + 1).padStart(2, "0")
						}),
						/* @__PURE__ */ x("strong", {
							className: "mt-1 block text-xs text-foreground",
							children: e.label
						}),
						/* @__PURE__ */ x("p", {
							className: "mt-2 text-[11px] leading-5 text-muted-foreground",
							children: e.description
						})
					]
				}, e.id))
			}) : null,
			/* @__PURE__ */ x("p", {
				className: "mw-meta mt-5 border-t border-border pt-4 text-muted-foreground",
				children: "Text equivalent: every axis, state, basis, source reference, review stage, and guardrail remains live text."
			})
		]
	});
}
// src/screens/aws-legal.tsx
function t1() {
	return /* @__PURE__ */ S("section", {
		className: "mw-shell-wide min-h-[760px] py-14",
		children: [
			/* @__PURE__ */ S("div", {
				className: "flex items-center gap-4",
				children: [
					/* @__PURE__ */ x("div", { className: "h-0.5 flex-1 bg-primary" }),
					/* @__PURE__ */ x("span", {
						className: "mw-eyebrow text-primary",
						children: "12 / The boundary"
					}),
					/* @__PURE__ */ x("div", { className: "h-0.5 flex-1 bg-primary" })
				]
			}),
			/* @__PURE__ */ x("h2", {
				className: "mw-display mt-8 text-5xl font-black uppercase sm:text-7xl",
				children: "Cool. Now the law gets involved."
			}),
			/* @__PURE__ */ x("p", {
				className: "mw-reading mt-5 text-base leading-7 text-muted-foreground",
				children: "Evidence asks what happened. Law asks what rule would apply. Those are different layers and must stay visually separate."
			}),
			/* @__PURE__ */ x("div", {
				className: "mt-8",
				children: /* @__PURE__ */ x(e1, {})
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-8 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]",
				children: [/* @__PURE__ */ x(ap, { ...J.legal }), /* @__PURE__ */ S("div", {
					className: "grid gap-4",
					children: [/* @__PURE__ */ x(W, {
						variant: "legal-instrument",
						sourceId: "LAW-FIX-01",
						title: "Synthetic Cross-Border Movement Instrument",
						excerpt: "Reference-only fixture. It exists to prove legal source presentation, not to assert real law.",
						citation: "LAW-FIX-01",
						provenance: "fixture/aws/0042/law-01",
						verification: "reference-only"
					}), /* @__PURE__ */ x(rd, {
						code: "LAW-FIX-02",
						source: "Synthetic Protected-Passage Rule",
						locator: "fixture/aws/0042/law-02",
						variant: "legal"
					})]
				})]
			})
		]
	});
}
// src/screens/community.tsx
function n1() {
	return /* @__PURE__ */ S("div", {
		className: "bg-background text-foreground",
		children: [/* @__PURE__ */ x(ed, {
			caseId: J.caseId,
			surface: "community"
		}), /* @__PURE__ */ S("main", {
			className: "mw-shell-wide py-12",
			children: [/* @__PURE__ */ x(af, {
				caseId: J.caseId,
				eyebrow: "13 / Community / MW-0042",
				title: J.title,
				summary: "Ask, follow, save, and submit context without mutating canonical evidence.",
				status: J.status,
				variant: "community",
				actions: /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ x(E, {
					variant: "secondary",
					children: "Follow"
				}), /* @__PURE__ */ x(E, {
					variant: "ghost",
					children: "Save"
				})] })
			}), /* @__PURE__ */ S("div", {
				className: "mt-8 grid gap-5 lg:grid-cols-[1.4fr_.7fr]",
				children: [/* @__PURE__ */ x(eh, {
					question: "If the person match is partial, why is the overall correlation still high?",
					moderatorNote: "Temporal and source-independence dimensions are strong. Identity remains a blocking uncertainty and is shown separately.",
					submission: J.community.submission
				}), /* @__PURE__ */ S("aside", {
					className: "grid content-start gap-4",
					children: [/* @__PURE__ */ S("div", {
						className: "grid grid-cols-3 gap-3",
						children: [
							/* @__PURE__ */ x(K, {
								label: "Following",
								value: String(J.community.following),
								context: "members"
							}),
							/* @__PURE__ */ x(K, {
								label: "Saved",
								value: String(J.community.saved),
								context: "case saves"
							}),
							/* @__PURE__ */ x(K, {
								label: "Discussion",
								value: String(J.community.discussions),
								context: "threads"
							})
						]
					}), /* @__PURE__ */ x("p", {
						className: "mw-meta border border-warning p-4 text-warning",
						children: "Community submission ≠ canonical evidence. Provenance must survive review first."
					})]
				})]
			})]
		})]
	});
}
// src/screens/correlation.tsx
function r1() {
	return /* @__PURE__ */ S("section", {
		className: "mw-shell-wide min-h-[760px] py-14",
		children: [
			/* @__PURE__ */ x("p", {
				className: "mw-eyebrow text-primary",
				children: "11 / MW-0042 / Correlation"
			}),
			/* @__PURE__ */ x("h2", {
				className: "mw-display mt-4 max-w-5xl text-5xl font-black uppercase leading-[0.94] sm:text-7xl",
				children: "The trails are starting to line up."
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-5 text-lg text-muted-foreground",
				children: "That still doesn’t make them the same thing."
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-10 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]",
				children: [/* @__PURE__ */ x(df, {
					records: J.records,
					score: J.correlation.score
				}), /* @__PURE__ */ x(of, { ...J.correlation })]
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-5 text-sm font-semibold text-warning",
				children: "Identity remains incomplete. Case stays open."
			})
		]
	});
}
// src/screens/design-system.tsx
var i1 = [
	["Crimson", "bg-primary"],
	["Supported", "bg-success"],
	["Partial", "bg-warning"],
	["Unresolved", "bg-unresolved"],
	["Info", "bg-info"],
	["RGBL Red", "bg-rgbl-red"],
	["RGBL Green", "bg-rgbl-green"],
	["RGBL Blue", "bg-rgbl-blue"],
	["RGBL Light", "bg-rgbl-light"]
];
function a1() {
	let [e, t] = T(!1);
	return /* @__PURE__ */ S("section", {
		className: "mw-shell-wide py-12",
		children: [
			/* @__PURE__ */ x("p", {
				className: "mw-eyebrow text-primary",
				children: "16 / Design system"
			}),
			/* @__PURE__ */ x("h1", {
				className: "mw-display mt-4 text-5xl font-black uppercase sm:text-7xl",
				children: "Rocksoul UI / MoonWitness grammar."
			}),
			/* @__PURE__ */ x("p", {
				className: "mw-reading mt-5 text-base leading-7 text-muted-foreground",
				children: "Tokens, primitives, states, research patterns, and operational surfaces stay traceable to rocksoul-assets."
			}),
			/* @__PURE__ */ S("div", {
				className: "mw-section",
				children: [/* @__PURE__ */ x("h2", {
					className: "text-2xl font-bold",
					children: "Color semantics"
				}), /* @__PURE__ */ x("div", {
					className: "mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5",
					children: i1.map(([e, t]) => /* @__PURE__ */ S("div", {
						className: "border border-border bg-card p-3",
						children: [/* @__PURE__ */ x("div", { className: `h-20 ${t}` }), /* @__PURE__ */ x("p", {
							className: "mw-meta mt-3",
							children: e
						})]
					}, e))
				})]
			}),
			/* @__PURE__ */ S("div", {
				className: "mw-section",
				children: [/* @__PURE__ */ x("h2", {
					className: "text-2xl font-bold",
					children: "Typography"
				}), /* @__PURE__ */ S("div", {
					className: "mt-6 grid gap-5",
					children: [
						/* @__PURE__ */ x("p", {
							className: "mw-display text-6xl font-black uppercase",
							children: "Inter Tight / Display"
						}),
						/* @__PURE__ */ x("p", {
							className: "text-lg",
							children: "Inter / readable body. Evidence should never lose readability to style."
						}),
						/* @__PURE__ */ x("p", {
							className: "mw-eyebrow",
							children: "IBM Plex Mono / archive metadata / 0.16em"
						})
					]
				})]
			}),
			/* @__PURE__ */ S("div", {
				className: "mw-section",
				children: [
					/* @__PURE__ */ x("h2", {
						className: "text-2xl font-bold",
						children: "Primitive states"
					}),
					/* @__PURE__ */ S("div", {
						className: "mt-6 flex flex-wrap gap-3",
						children: [
							/* @__PURE__ */ x(E, { children: "Primary" }),
							/* @__PURE__ */ x(E, {
								variant: "secondary",
								children: "Secondary"
							}),
							/* @__PURE__ */ x(E, {
								variant: "ghost",
								children: "Ghost"
							}),
							/* @__PURE__ */ x(E, {
								variant: "destructive",
								children: "Danger"
							}),
							/* @__PURE__ */ x(E, {
								disabled: !0,
								children: "Loading"
							}),
							/* @__PURE__ */ x(E, {
								disabled: !0,
								children: "Disabled"
							})
						]
					}),
					/* @__PURE__ */ x("div", {
						className: "mt-5 flex flex-wrap gap-2",
						children: [
							"supported",
							"verified",
							"contested",
							"partial",
							"unresolved",
							"restricted",
							"prohibited",
							"info",
							"neutral"
						].map((e) => /* @__PURE__ */ x(L, {
							variant: e,
							children: e
						}, e))
					}),
					/* @__PURE__ */ S("div", {
						className: "mt-8 grid gap-5 lg:grid-cols-2",
						children: [/* @__PURE__ */ S("div", {
							className: "grid gap-4",
							children: [
								/* @__PURE__ */ S("div", {
									className: "grid gap-2",
									children: [/* @__PURE__ */ x(j, {
										htmlFor: "demo-input",
										children: "Input"
									}), /* @__PURE__ */ x(D, {
										id: "demo-input",
										placeholder: "Source ID"
									})]
								}),
								/* @__PURE__ */ S("div", {
									className: "grid gap-2",
									children: [
										/* @__PURE__ */ x(j, {
											htmlFor: "demo-error",
											children: "Error"
										}),
										/* @__PURE__ */ x(D, {
											id: "demo-error",
											"aria-invalid": !0,
											placeholder: "Source ID"
										}),
										/* @__PURE__ */ x("p", {
											className: "text-sm text-destructive",
											children: "Source locator is required."
										})
									]
								}),
								/* @__PURE__ */ S("div", {
									className: "grid gap-2",
									children: [
										/* @__PURE__ */ x(j, {
											htmlFor: "demo-textarea",
											children: "Textarea"
										}),
										/* @__PURE__ */ x(ut, {
											id: "demo-textarea",
											maxLength: 120,
											defaultValue: "Not enough yet."
										}),
										/* @__PURE__ */ x("p", {
											className: "text-xs text-muted-foreground",
											children: "0 / 120"
										})
									]
								}),
								/* @__PURE__ */ S("div", {
									className: "grid gap-2",
									children: [/* @__PURE__ */ x(j, {
										htmlFor: "demo-select",
										children: "Select"
									}), /* @__PURE__ */ S(rr, {
										defaultValue: "supported",
										children: [/* @__PURE__ */ x(or, {
											id: "demo-select",
											children: /* @__PURE__ */ x(sr, { placeholder: "Select status" })
										}), /* @__PURE__ */ S(ir, { children: [/* @__PURE__ */ x(ar, {
											value: "supported",
											children: "Supported"
										}), /* @__PURE__ */ x(ar, {
											value: "unresolved",
											children: "Unresolved"
										})] })]
									})]
								})
							]
						}), /* @__PURE__ */ S("div", { children: [
							/* @__PURE__ */ S("div", {
								className: "flex items-start gap-2",
								children: [/* @__PURE__ */ x(ln, {
									id: "demo-checkbox",
									defaultChecked: !0
								}), /* @__PURE__ */ S("div", {
									className: "grid gap-1",
									children: [/* @__PURE__ */ x(j, {
										htmlFor: "demo-checkbox",
										children: "Checkbox"
									}), /* @__PURE__ */ x("p", {
										className: "text-sm text-muted-foreground",
										children: "Labels activate the control."
									})]
								})]
							}),
							/* @__PURE__ */ S(tr, {
								defaultValue: "a",
								className: "mt-4",
								children: [/* @__PURE__ */ S("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ x(nr, {
										value: "a",
										id: "demo-radio-a"
									}), /* @__PURE__ */ x(j, {
										htmlFor: "demo-radio-a",
										children: "Radio A"
									})]
								}), /* @__PURE__ */ S("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ x(nr, {
										value: "b",
										id: "demo-radio-b"
									}), /* @__PURE__ */ x(j, {
										htmlFor: "demo-radio-b",
										children: "Radio B"
									})]
								})]
							}),
							/* @__PURE__ */ S("div", {
								className: "mt-4 flex items-start gap-2",
								children: [/* @__PURE__ */ x(er, {
									id: "demo-switch",
									defaultChecked: !0
								}), /* @__PURE__ */ S("div", {
									className: "grid gap-1",
									children: [/* @__PURE__ */ x(j, {
										htmlFor: "demo-switch",
										children: "Switch"
									}), /* @__PURE__ */ x("p", {
										className: "text-sm text-muted-foreground",
										children: "Binary states only."
									})]
								})]
							}),
							/* @__PURE__ */ x(E, {
								className: "mt-5",
								variant: "secondary",
								onClick: () => t(!0),
								children: "Open dialog"
							})
						] })]
					}),
					/* @__PURE__ */ x(it, {
						open: e,
						onOpenChange: t,
						children: /* @__PURE__ */ x(at, { children: /* @__PURE__ */ S(ct, { children: [/* @__PURE__ */ x(lt, { children: "Accessible dialog" }), /* @__PURE__ */ x(ot, { children: "Native modal behavior, Escape close, and focus restoration are part of the contract." })] }) })
					})
				]
			}),
			/* @__PURE__ */ S("div", {
				className: "mw-section",
				children: [/* @__PURE__ */ x("h2", {
					className: "text-2xl font-bold",
					children: "Research components"
				}), /* @__PURE__ */ S("div", {
					className: "mt-6 grid gap-4 lg:grid-cols-2",
					children: [
						/* @__PURE__ */ x(nd, {
							domain: "PERSON",
							recordId: "PERSON-0042-A",
							repo: "rocksoul-superhero",
							claim: "Identity match is incomplete.",
							provenance: "SRC-PERSON-0042-A",
							verification: "partial",
							status: "partial",
							canonical: !1,
							flagged: !0
						}),
						/* @__PURE__ */ x(W, {
							sourceId: "SRC-STORY-0042-A",
							title: "A route nobody remembers taking",
							excerpt: "Synthetic source block used for component review.",
							citation: "STORY-0042-A",
							provenance: "fixture/story/0042/a",
							verification: "source-linked"
						}),
						/* @__PURE__ */ x(rd, {
							code: "SRC-EVENT-0042-A",
							source: "Synthetic event log",
							locator: "fixture/event/0042/a",
							variant: "block"
						}),
						/* @__PURE__ */ x(od, {
							id: "SUB-0042-01",
							state: "needs-context",
							title: "Possible second event trace",
							body: "Provenance incomplete — not canonical evidence."
						})
					]
				})]
			}),
			/* @__PURE__ */ S("div", {
				className: "mw-section",
				children: [
					/* @__PURE__ */ x("h2", {
						className: "text-2xl font-bold",
						children: "System patterns"
					}),
					/* @__PURE__ */ S("div", {
						className: "mt-6 grid gap-4 lg:grid-cols-3",
						children: [
							/* @__PURE__ */ x(q, { state: "empty" }),
							/* @__PURE__ */ x(q, { state: "loading" }),
							/* @__PURE__ */ x(q, { state: "error" })
						]
					}),
					/* @__PURE__ */ S("div", {
						className: "mt-6 grid gap-3",
						children: [/* @__PURE__ */ x(lr, { className: "h-4 w-full" }), /* @__PURE__ */ x(lr, { className: "h-10 w-full" })]
					})
				]
			}),
			/* @__PURE__ */ S("div", {
				className: "mw-section",
				children: [/* @__PURE__ */ S("div", {
					className: "flex flex-wrap items-end justify-between gap-4",
					children: [/* @__PURE__ */ S("div", { children: [
						/* @__PURE__ */ x("p", {
							className: "mw-eyebrow text-warning",
							children: "Visual language / stable v1.3"
						}),
						/* @__PURE__ */ S("h2", {
							className: "mt-2 text-2xl font-bold",
							children: [
								h.packCount,
								" packs / ",
								h.canonicalAssetCount,
								" canonical assets"
							]
						}),
						/* @__PURE__ */ x("p", {
							className: "mt-2 max-w-3xl text-sm leading-6 text-muted-foreground",
							children: "Released upstream visual language. The registry, runtime motion, and developer distribution are now stable UI contracts."
						})
					] }), /* @__PURE__ */ S(L, {
						variant: "verified",
						children: ["STABLE · ", h.commit.slice(0, 8)]
					})]
				}), /* @__PURE__ */ x("div", {
					className: "mt-6",
					children: /* @__PURE__ */ x(dc, {
						initialCategory: "Investigation",
						limit: 6,
						compact: !0
					})
				})]
			}),
			/* @__PURE__ */ S("div", {
				className: "mw-section",
				children: [
					/* @__PURE__ */ x("h2", {
						className: "text-2xl font-bold",
						children: "Tabs / compact platform rows"
					}),
					/* @__PURE__ */ x("div", {
						className: "mt-5",
						children: /* @__PURE__ */ S(ui, {
							defaultValue: "evidence",
							children: [
								/* @__PURE__ */ S(ea, { children: [
									/* @__PURE__ */ x(ta, {
										value: "evidence",
										children: "Evidence"
									}),
									/* @__PURE__ */ x(ta, {
										value: "correlation",
										children: "Correlation"
									}),
									/* @__PURE__ */ x(ta, {
										value: "legal",
										children: "Legal"
									})
								] }),
								/* @__PURE__ */ x(di, {
									value: "evidence",
									children: /* @__PURE__ */ x("p", {
										className: "text-sm",
										children: "Evidence remains independently inspectable."
									})
								}),
								/* @__PURE__ */ x(di, {
									value: "correlation",
									children: /* @__PURE__ */ x("p", {
										className: "text-sm",
										children: "Score never hides its explanation."
									})
								}),
								/* @__PURE__ */ x(di, {
									value: "legal",
									children: /* @__PURE__ */ x("p", {
										className: "text-sm",
										children: "Source law and review stay distinct."
									})
								})
							]
						})
					}),
					/* @__PURE__ */ x(cr, {}),
					/* @__PURE__ */ S("div", {
						className: "mw-platform mt-6 border border-border bg-background p-4 text-foreground",
						children: [
							/* @__PURE__ */ x(cd, {
								repo: "rocksoul-superhero",
								status: "degraded",
								queue: 1
							}),
							/* @__PURE__ */ x(G, {
								timestamp: "05:31",
								actor: "reviewer",
								action: "context.requested",
								resource: "SUB-0042-01",
								result: "pending",
								traceId: "TRACE-0042-B"
							}),
							/* @__PURE__ */ x("div", {
								className: "mt-4",
								children: /* @__PURE__ */ x(K, {
									label: "Blockers",
									value: "2",
									context: "stay visible",
									tone: "warning"
								})
							})
						]
					})
				]
			})
		]
	});
}
// src/screens/domain-screens.tsx
var o1 = {
	STORY: {
		number: "05",
		kicker: "Narrative record",
		statement: "What was told is a record. It is not automatically what happened."
	},
	EVENT: {
		number: "06",
		kicker: "Temporal record",
		statement: "Time makes a claim inspectable. It does not make identity automatic."
	},
	PERSON: {
		number: "07",
		kicker: "Identity record",
		statement: "Partial identity stays partial. The interface must resist completion by aesthetics."
	},
	RGBL: {
		number: "08",
		kicker: "Source-text record",
		statement: "Text can preserve a motif without proving a causal bridge."
	},
	AWS: {
		number: "09",
		kicker: "Legal boundary",
		statement: "Evidence reconstruction ends here. Legal interpretation starts after the line."
	}
};
function s1({ domain: e }) {
	if (e === "EVENT") {
		let e = J.recordDetails.EVENT.temporal;
		return /* @__PURE__ */ S("section", {
			className: "border border-rgbl-green bg-card p-5",
			"aria-labelledby": "event-window-heading",
			children: [
				/* @__PURE__ */ x("p", {
					className: "mw-meta text-rgbl-green-fg",
					children: "Temporal window / fixture"
				}),
				/* @__PURE__ */ x("h3", {
					id: "event-window-heading",
					className: "mt-3 text-lg font-bold",
					children: "Movement sits inside a bounded interval."
				}),
				/* @__PURE__ */ S("dl", {
					className: "mt-5 grid grid-cols-3 gap-3",
					children: [
						/* @__PURE__ */ S("div", {
							className: "border border-border p-3",
							children: [/* @__PURE__ */ x("dt", {
								className: "mw-meta text-muted-foreground",
								children: "Start"
							}), /* @__PURE__ */ x("dd", {
								className: "mw-display mt-2 text-3xl font-black",
								children: e.start
							})]
						}),
						/* @__PURE__ */ S("div", {
							className: "border border-border p-3",
							children: [/* @__PURE__ */ x("dt", {
								className: "mw-meta text-muted-foreground",
								children: "End"
							}), /* @__PURE__ */ x("dd", {
								className: "mw-display mt-2 text-3xl font-black",
								children: e.end
							})]
						}),
						/* @__PURE__ */ S("div", {
							className: "border border-border p-3",
							children: [/* @__PURE__ */ x("dt", {
								className: "mw-meta text-muted-foreground",
								children: "Timezone"
							}), /* @__PURE__ */ x("dd", {
								className: "mt-3 font-mono text-[10px] font-bold uppercase",
								children: e.timezone
							})]
						})
					]
				})
			]
		});
	}
	if (e === "PERSON") {
		let e = J.recordDetails.PERSON.matchDimensions, t = [
			["Role", e.role],
			["Movement", e.movement],
			["Identity", e.identity]
		];
		return /* @__PURE__ */ S("section", {
			className: "border border-warning bg-card p-5",
			"aria-labelledby": "identity-match-heading",
			children: [
				/* @__PURE__ */ x("p", {
					className: "mw-meta text-warning",
					children: "Identity dimensions / partial"
				}),
				/* @__PURE__ */ x("h3", {
					id: "identity-match-heading",
					className: "mt-3 text-lg font-bold",
					children: "Two attributes line up. Identity does not."
				}),
				/* @__PURE__ */ x("dl", {
					className: "mt-5 grid gap-2",
					children: t.map(([e, t]) => /* @__PURE__ */ S("div", {
						className: "flex items-center justify-between border-b border-border py-3",
						children: [/* @__PURE__ */ x("dt", {
							className: "mw-meta text-muted-foreground",
							children: e
						}), /* @__PURE__ */ x("dd", { children: /* @__PURE__ */ x(L, {
							variant: t ? "supported" : "partial",
							children: t ? "MATCH" : "NOT VERIFIED"
						}) })]
					}, e))
				}),
				/* @__PURE__ */ x("p", {
					className: "mt-4 text-sm leading-6 text-muted-foreground",
					children: "Identity remains a closure blocker even when role and movement align."
				})
			]
		});
	}
	if (e === "RGBL") {
		let e = J.recordDetails.RGBL.channels, t = [
			[
				"RED",
				e.red,
				"border-rgbl-red text-rgbl-red-fg"
			],
			[
				"GREEN",
				e.green,
				"border-rgbl-green text-rgbl-green-fg"
			],
			[
				"BLUE",
				e.blue,
				"border-rgbl-blue text-rgbl-blue-fg"
			],
			[
				"LIGHT",
				e.light,
				"border-rgbl-light text-rgbl-light-fg"
			]
		];
		return /* @__PURE__ */ S("section", {
			className: "border border-border bg-card p-5",
			"aria-labelledby": "rgbl-channel-heading",
			children: [
				/* @__PURE__ */ x("p", {
					className: "mw-meta text-rgbl-blue-fg",
					children: "RGBL channels / semantic source reading"
				}),
				/* @__PURE__ */ x("h3", {
					id: "rgbl-channel-heading",
					className: "mt-3 text-lg font-bold",
					children: "Four channels preserve different parts of the motif."
				}),
				/* @__PURE__ */ x("div", {
					className: "mt-5 grid gap-3 sm:grid-cols-2",
					children: t.map(([e, t, n]) => /* @__PURE__ */ S("div", {
						className: `border-l-2 bg-background p-4 ${n}`,
						children: [/* @__PURE__ */ x("p", {
							className: "mw-meta",
							children: e
						}), /* @__PURE__ */ x("p", {
							className: "mt-2 text-sm font-semibold text-foreground",
							children: t
						})]
					}, e))
				}),
				/* @__PURE__ */ x("p", {
					className: "mt-4 text-sm leading-6 text-muted-foreground",
					children: "Semantic relation is visible. Causal relation is not asserted."
				})
			]
		});
	}
	return /* @__PURE__ */ S("section", {
		className: "border border-border bg-card p-5",
		children: [/* @__PURE__ */ x("p", {
			className: "mw-meta text-rgbl-red-fg",
			children: "Narrative provenance"
		}), /* @__PURE__ */ S("dl", {
			className: "mt-4 grid gap-2 text-sm",
			children: [
				/* @__PURE__ */ S("div", {
					className: "flex justify-between gap-3",
					children: [/* @__PURE__ */ x("dt", {
						className: "text-muted-foreground",
						children: "Type"
					}), /* @__PURE__ */ x("dd", { children: J.recordDetails.STORY.sourceType })]
				}),
				/* @__PURE__ */ S("div", {
					className: "flex justify-between gap-3",
					children: [/* @__PURE__ */ x("dt", {
						className: "text-muted-foreground",
						children: "Locator"
					}), /* @__PURE__ */ x("dd", { children: J.recordDetails.STORY.locator })]
				}),
				/* @__PURE__ */ S("div", {
					className: "flex justify-between gap-3",
					children: [/* @__PURE__ */ x("dt", {
						className: "text-muted-foreground",
						children: "Independent"
					}), /* @__PURE__ */ x("dd", { children: "YES" })]
				})
			]
		})]
	});
}
function Z({ domain: e }) {
	let t = o1[e];
	if (e === "AWS") return /* @__PURE__ */ S("section", {
		className: "mw-shell-wide min-h-[760px] py-14",
		children: [
			/* @__PURE__ */ S("p", {
				className: "mw-eyebrow text-primary",
				children: [t.number, " / AWS"]
			}),
			/* @__PURE__ */ x("p", {
				className: "mw-meta mt-3 text-muted-foreground",
				children: t.kicker
			}),
			/* @__PURE__ */ x("h2", {
				className: "mw-display mt-4 max-w-5xl text-5xl font-black uppercase leading-[0.94] sm:text-7xl",
				children: "THE BOUNDARY QUESTION."
			}),
			/* @__PURE__ */ x("p", {
				className: "mw-reading mt-6 text-lg leading-8 text-muted-foreground",
				children: t.statement
			}),
			/* @__PURE__ */ x("div", {
				className: "mt-10",
				children: /* @__PURE__ */ x(nf, {
					legalState: J.legal.status,
					children: /* @__PURE__ */ x("p", {
						className: "text-sm font-semibold",
						children: "Cool. Now the law gets involved."
					})
				})
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-8 grid gap-4 lg:grid-cols-[.8fr_1.2fr]",
				children: [/* @__PURE__ */ x(ap, { ...J.legal }), /* @__PURE__ */ x("div", {
					className: "grid gap-4",
					children: J.legal.instruments.map((e) => /* @__PURE__ */ x(W, {
						id: `source-${e.id.toLowerCase()}`,
						variant: "legal-instrument",
						sourceId: e.id,
						title: e.title,
						excerpt: `${e.type}. This fixture remains ${e.status}.`,
						citation: e.id,
						provenance: e.locator,
						verification: e.status
					}, e.id))
				})]
			}),
			/* @__PURE__ */ x("p", {
				className: "mw-meta mt-6 border-t border-border pt-4 text-muted-foreground",
				children: J.legal.conclusion
			})
		]
	});
	let n = J.records.find((t) => t.domain === e);
	if (!n) return null;
	let r = J.recordDetails[e];
	return /* @__PURE__ */ x("section", {
		className: "mw-shell-wide min-h-[760px] py-14",
		children: /* @__PURE__ */ S("div", {
			className: "grid gap-10 lg:grid-cols-[0.8fr_1.2fr]",
			children: [/* @__PURE__ */ S("div", { children: [
				/* @__PURE__ */ S("p", {
					className: "mw-eyebrow text-primary",
					children: [
						t.number,
						" / ",
						e
					]
				}),
				/* @__PURE__ */ x("p", {
					className: "mw-meta mt-3 text-muted-foreground",
					children: t.kicker
				}),
				/* @__PURE__ */ x("h2", {
					className: "mw-display mt-4 text-5xl font-black uppercase leading-[0.94] sm:text-7xl",
					children: n.title
				}),
				/* @__PURE__ */ x("p", {
					className: "mw-reading mt-6 text-lg leading-8 text-muted-foreground",
					children: t.statement
				}),
				/* @__PURE__ */ S("div", {
					className: "mt-6 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ x(L, {
						variant: n.status,
						children: n.status
					}), /* @__PURE__ */ x(L, {
						variant: r.independent ? "verified" : "unresolved",
						children: r.independent ? "independent source" : "dependency unknown"
					})]
				}),
				/* @__PURE__ */ S("dl", {
					className: "mw-meta mt-6 grid gap-2 border-t border-border pt-4 text-muted-foreground",
					children: [/* @__PURE__ */ S("div", {
						className: "flex justify-between gap-3",
						children: [/* @__PURE__ */ x("dt", { children: "Source type" }), /* @__PURE__ */ x("dd", {
							className: "text-right text-foreground",
							children: r.sourceType
						})]
					}), /* @__PURE__ */ S("div", {
						className: "flex justify-between gap-3",
						children: [/* @__PURE__ */ x("dt", { children: "Locator" }), /* @__PURE__ */ x("dd", {
							className: "text-right text-foreground",
							children: r.locator
						})]
					})]
				})
			] }), /* @__PURE__ */ S("div", {
				className: "grid gap-4",
				children: [
					/* @__PURE__ */ x(nd, {
						domain: n.domain,
						recordId: n.recordId,
						repo: n.sourceRepo,
						claim: n.description,
						provenance: n.source,
						verification: n.verification,
						status: n.status,
						canonical: n.canonicalStatus === "canonical",
						flagged: n.domain === "PERSON",
						selected: n.domain === "EVENT",
						sourceHref: `#source-${n.domain.toLowerCase()}`
					}),
					/* @__PURE__ */ x(s1, { domain: n.domain }),
					n.domain === "EVENT" ? /* @__PURE__ */ x(id, {
						variant: "event",
						timestamp: `${J.recordDetails.EVENT.temporal.start}–${J.recordDetails.EVENT.temporal.end}`,
						title: "Movement inside missing interval",
						description: "Fixture event interval remains independently inspectable.",
						source: n.source,
						status: n.verification
					}) : null,
					/* @__PURE__ */ x(W, {
						id: `source-${n.domain.toLowerCase()}`,
						variant: n.domain === "RGBL" ? "quote" : "record",
						sourceId: n.source,
						title: n.title,
						excerpt: n.description,
						citation: n.recordId,
						provenance: r.locator,
						verification: n.verification
					})
				]
			})]
		})
	});
}
var c1 = () => /* @__PURE__ */ x(Z, { domain: "STORY" }), l1 = () => /* @__PURE__ */ x(Z, { domain: "EVENT" }), u1 = () => /* @__PURE__ */ x(Z, { domain: "PERSON" }), d1 = () => /* @__PURE__ */ x(Z, { domain: "RGBL" }), e0 = () => /* @__PURE__ */ x(Z, { domain: "AWS" });
// src/screens/auth.tsx
function t0() {
	return /* @__PURE__ */ x("section", {
		className: "flex min-h-[760px] items-center justify-center bg-background px-4 py-12 text-foreground",
		children: /* @__PURE__ */ S("div", {
			className: "grid w-full max-w-5xl overflow-hidden border border-border bg-card lg:grid-cols-[1fr_.85fr]",
			children: [/* @__PURE__ */ S("div", {
				className: "hidden min-h-[620px] border-r border-border p-10 lg:flex lg:flex-col lg:justify-between",
				children: [/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("p", {
					className: "mw-eyebrow text-primary",
					children: "14 / Community identity"
				}), /* @__PURE__ */ x("h1", {
					className: "mw-display mt-5 text-6xl font-black uppercase leading-[0.92]",
					children: "Enter the observatory."
				})] }), /* @__PURE__ */ x("p", {
					className: "max-w-md text-sm leading-6 text-muted-foreground",
					children: "Membership can unlock following, saved cases, discussion, and context submission. Public evidence remains readable without login."
				})]
			}), /* @__PURE__ */ x("div", {
				className: "p-6 sm:p-10",
				children: /* @__PURE__ */ x(ih, {})
			})]
		})
	});
}
// src/screens/landing.tsx
var n0 = [
	[
		"observe",
		"01",
		"OBSERVE",
		"Something happened. Record it before the story hardens around it."
	],
	[
		"trace",
		"02",
		"TRACE",
		"Keep source, time, identity, and provenance attached to every fragment."
	],
	[
		"reconstruct",
		"03",
		"RECONSTRUCT",
		"Build relationships without forcing identity."
	],
	[
		"weigh",
		"04",
		"WEIGH / MIZAN",
		"Expose dimensions, contradictions, confidence, and what is still missing."
	],
	[
		"verify",
		"05",
		"VERIFY",
		"Let supported stay supported, partial stay partial, and unresolved stay open."
	]
];
function r0() {
	return /* @__PURE__ */ x(sc, {});
}
function i0() {
	return /* @__PURE__ */ x("section", {
		id: "manifesto",
		className: "mw-shell-wide mw-section scroll-mt-20",
		children: /* @__PURE__ */ S("div", {
			className: "grid gap-12 lg:grid-cols-[0.65fr_1.35fr]",
			children: [/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("p", {
				className: "mw-eyebrow text-primary",
				children: "02 / Manifesto"
			}), /* @__PURE__ */ S("h2", {
				className: "mw-display mt-4 text-5xl font-black uppercase leading-[0.95] sm:text-7xl",
				children: [
					"Mystery can stay.",
					/* @__PURE__ */ x("br", {}),
					"Evidence cannot hide."
				]
			})] }), /* @__PURE__ */ S("div", {
				className: "mw-reading self-end",
				children: [
					/* @__PURE__ */ x("p", {
						className: "text-xl leading-8 sm:text-2xl sm:leading-9",
						children: "MoonWitness is not built to make every trail become a conclusion."
					}),
					/* @__PURE__ */ x("p", {
						className: "mt-6 text-base leading-7 text-muted-foreground",
						children: "A story may align with an event. A person may remain partial. A text may preserve the motif. The interface should show what connects, what contradicts, who supplied it, and where certainty stops."
					}),
					/* @__PURE__ */ x("p", {
						className: "mt-6 text-base font-bold",
						children: "Not enough yet is still an answer."
					})
				]
			})]
		})
	});
}
function a0() {
	return /* @__PURE__ */ x("section", {
		id: "rocksoul",
		className: "mw-shell-wide mw-section",
		children: /* @__PURE__ */ S("div", {
			className: "grid min-h-[520px] gap-8 border border-border bg-card p-6 sm:p-10 lg:grid-cols-[1fr_1fr]",
			children: [/* @__PURE__ */ S("div", {
				className: "flex flex-col justify-between",
				children: [/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("p", {
					className: "mw-eyebrow text-primary",
					children: "03 / Rocksoul"
				}), /* @__PURE__ */ S("h2", {
					className: "mw-display mt-4 text-5xl font-black uppercase sm:text-7xl",
					children: [
						"The thread,",
						/* @__PURE__ */ x("br", {}),
						"not the throne."
					]
				})] }), /* @__PURE__ */ x("p", {
					className: "mw-reading text-sm leading-6 text-muted-foreground",
					children: "Rocksoul moves across records and repositories as a connective character. MoonWitness remains the observatory and product identity."
				})]
			}), /* @__PURE__ */ S("div", {
				className: "relative min-h-80 overflow-hidden border border-border bg-background",
				"aria-label": "Abstract Rocksoul character field",
				children: [
					/* @__PURE__ */ x("div", { className: "absolute inset-x-[20%] bottom-0 top-[22%] border-x border-border bg-panel" }),
					/* @__PURE__ */ x("div", { className: "absolute left-1/2 top-[12%] size-28 -translate-x-1/2 rounded-full border border-primary bg-card" }),
					/* @__PURE__ */ x("div", {
						className: "absolute bottom-6 left-6 right-6 border-t border-primary pt-3",
						children: /* @__PURE__ */ x("span", {
							className: "mw-meta text-primary",
							children: "ROCKSOUL / CHARACTER SIGNAL"
						})
					})
				]
			})]
		})
	});
}
function o0() {
	return /* @__PURE__ */ S("section", {
		id: "repositories",
		className: "mw-shell-wide mw-section",
		children: [/* @__PURE__ */ S("div", {
			className: "flex flex-wrap items-end justify-between gap-5",
			children: [/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("p", {
				className: "mw-eyebrow text-primary",
				children: "04 / Repository universe"
			}), /* @__PURE__ */ x("h2", {
				className: "mw-display mt-3 text-4xl font-black uppercase sm:text-6xl",
				children: "Five sources. One observatory."
			})] }), /* @__PURE__ */ x("p", {
				className: "mw-reading text-sm leading-6 text-muted-foreground",
				children: "STORY, EVENT, PERSON, and RGBL enter evidence reconstruction. AWS enters after correlation as the legal/regulatory boundary."
			})]
		}), /* @__PURE__ */ S("div", {
			className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5",
			children: [
				/* @__PURE__ */ x(U, {
					repo: "rocksoul-legend",
					domain: "STORY",
					status: "healthy",
					records: 1,
					schema: "v1",
					lastSync: "fixture"
				}),
				/* @__PURE__ */ x(U, {
					repo: "rocksoul-event",
					domain: "EVENT",
					status: "healthy",
					records: 1,
					schema: "v1",
					lastSync: "fixture"
				}),
				/* @__PURE__ */ x(U, {
					repo: "rocksoul-superhero",
					domain: "PERSON",
					status: "degraded",
					records: 1,
					schema: "v1",
					lastSync: "fixture"
				}),
				/* @__PURE__ */ x(U, {
					repo: "rocksoul-rgbl",
					domain: "RGBL",
					status: "healthy",
					records: 1,
					schema: "v1",
					lastSync: "fixture"
				}),
				/* @__PURE__ */ x(U, {
					repo: "rocksoul-aws",
					domain: "AWS / downstream",
					status: "healthy",
					records: 1,
					schema: "v1",
					lastSync: "fixture"
				})
			]
		})]
	});
}
function s0() {
	return /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ x("div", {
		id: "method",
		className: "mw-shell-wide scroll-mt-20",
		children: /* @__PURE__ */ x(lh, {})
	}), /* @__PURE__ */ x("section", {
		className: "mw-shell-wide mw-section",
		children: /* @__PURE__ */ S("div", {
			className: "grid gap-12 lg:grid-cols-[0.7fr_1.3fr]",
			children: [/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("p", {
				className: "mw-eyebrow text-primary",
				children: "Method"
			}), /* @__PURE__ */ S("h2", {
				className: "mw-display mt-4 text-4xl font-black uppercase sm:text-6xl",
				children: [
					"From record",
					/* @__PURE__ */ x("br", {}),
					"to restraint."
				]
			})] }), /* @__PURE__ */ x("div", {
				className: "grid border-t border-border",
				children: n0.map(([e, t, n, r]) => /* @__PURE__ */ x("article", {
					id: e,
					className: "scroll-mt-24 border-b border-border py-6",
					children: /* @__PURE__ */ S("div", {
						className: "grid gap-4 sm:grid-cols-[80px_1fr_1.4fr]",
						children: [
							/* @__PURE__ */ x("span", {
								className: "mw-eyebrow text-muted-foreground",
								children: t
							}),
							/* @__PURE__ */ x("h3", {
								className: "text-lg font-bold",
								children: n
							}),
							/* @__PURE__ */ x("p", {
								className: "text-sm leading-6 text-muted-foreground",
								children: r
							})
						]
					})
				}, e))
			})]
		})
	})] });
}
function c0() {
	return /* @__PURE__ */ S("div", {
		id: "top",
		className: "bg-background text-foreground",
		children: [/* @__PURE__ */ x(ed, {}), /* @__PURE__ */ S("main", { children: [
			/* @__PURE__ */ x(r0, {}),
			/* @__PURE__ */ x(i0, {}),
			/* @__PURE__ */ x(a0, {}),
			/* @__PURE__ */ x(o0, {}),
			/* @__PURE__ */ x(s0, {})
		] })]
	});
}
// src/screens/mw0042-overview.tsx
function l0() {
	let e = /* @__PURE__ */ x("div", {
		id: "case-overview",
		className: "scroll-mt-24",
		children: /* @__PURE__ */ x(af, {
			caseId: J.caseId,
			eyebrow: J.eyebrow,
			title: J.title,
			summary: J.summary,
			status: J.status,
			metadata: [{
				label: "updated",
				value: "05:30 WIB / fixture"
			}]
		})
	}), t = /* @__PURE__ */ x(rp, {
		records: J.records,
		compact: !0
	}), n = /* @__PURE__ */ x("section", {
		id: "evidence",
		className: "scroll-mt-24",
		children: /* @__PURE__ */ x(am, { records: J.records })
	}), r = /* @__PURE__ */ S("section", {
		id: "correlation",
		className: "scroll-mt-24",
		children: [
			/* @__PURE__ */ x("p", {
				className: "mw-eyebrow text-primary",
				children: "MW-0042 / Correlation"
			}),
			/* @__PURE__ */ x("h2", {
				className: "mw-display mt-4 max-w-5xl text-4xl font-black uppercase leading-[0.94] sm:text-6xl",
				children: "The trails are starting to line up."
			}),
			/* @__PURE__ */ x("p", {
				className: "mt-4 text-base text-muted-foreground",
				children: "That still doesn’t make them the same thing."
			}),
			/* @__PURE__ */ x("div", {
				className: "mt-6",
				children: /* @__PURE__ */ x(om, {
					records: J.records,
					correlation: J.correlation
				})
			})
		]
	}), i = /* @__PURE__ */ x("section", {
		id: "aws",
		className: "scroll-mt-24",
		children: /* @__PURE__ */ x(sm, {
			legal: J.legal,
			sources: [{
				id: "LAW-FIX-01",
				title: "Synthetic Cross-Border Movement Instrument",
				excerpt: "Reference-only fixture used to prove legal-source presentation.",
				locator: "fixture/aws/0042/law-01"
			}, {
				id: "LAW-FIX-02",
				title: "Synthetic Protected-Passage Rule",
				excerpt: "Reference-only fixture. No real jurisdiction is asserted.",
				locator: "fixture/aws/0042/law-02"
			}]
		})
	}), a = /* @__PURE__ */ x(cm, { cases: [{
		caseId: "MW-0038",
		title: "Night Window",
		summary: "A separate synthetic case sharing temporal structure, not identity.",
		status: "partial",
		traceCount: 3,
		updatedAt: "fixture"
	}, {
		caseId: "MW-0048",
		title: "Return Signal",
		summary: "A separate synthetic case sharing motif structure, not causation.",
		status: "unresolved",
		traceCount: 2,
		updatedAt: "fixture"
	}] });
	return /* @__PURE__ */ S("article", {
		id: "case",
		className: "scroll-mt-16 bg-background text-foreground",
		"data-surface-personality": "editorial",
		children: [/* @__PURE__ */ x(ed, { caseId: J.caseId }), /* @__PURE__ */ S("div", {
			className: "mw-shell-wide py-10 sm:py-14",
			children: [
				/* @__PURE__ */ x("nav", {
					"aria-label": "MW-0042 sections",
					className: "mb-7 flex flex-wrap border-b border-border pb-3",
					children: [
						["Overview", "case-overview"],
						["Evidence", "evidence"],
						["Correlation", "correlation"],
						["AWS", "aws"]
					].map(([e, t]) => /* @__PURE__ */ x("a", {
						href: `#${t}`,
						className: "mw-link px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground hover:text-foreground",
						children: e
					}, t))
				}),
				/* @__PURE__ */ x(lm, {
					header: e,
					summary: t,
					evidence: n,
					correlation: r,
					legal: i,
					related: a
				}),
				/* @__PURE__ */ x("footer", {
					className: "mt-10 border-t border-border pt-4",
					children: /* @__PURE__ */ x("p", {
						className: "mw-meta text-muted-foreground",
						children: "Fixture only · correlation is not causation · unresolved remains a valid final state"
					})
				})
			]
		})]
	});
}
// src/screens/platform.tsx
var u0 = [{
	id: "PLATFORM-N-1",
	title: "Canonical blocker remains",
	body: "PERSON identity is still incomplete.",
	state: "unread",
	variant: "review"
}, {
	id: "PLATFORM-N-2",
	title: "Context requested",
	body: "SUB-0042-01 is waiting for provenance.",
	state: "unread",
	variant: "case-update"
}];
function d0({ actions: e } = {}) {
	return /* @__PURE__ */ x(du, {
		activeResource: "cases",
		breadcrumbs: [
			{
				label: "MoonWitness",
				href: "#dashboard"
			},
			{
				label: "Cases",
				href: "#cases"
			},
			{ label: J.caseId }
		],
		backendState: "degraded",
		notifications: u0,
		children: /* @__PURE__ */ S("div", {
			id: "platform",
			className: "px-4 py-8 sm:px-8 lg:px-12",
			children: [
				/* @__PURE__ */ x(af, {
					caseId: J.caseId,
					eyebrow: "15 / Platform / Case review",
					title: "Review the blockers.",
					summary: "Two blockers remain before closure. Dense operational surfaces stay clean and readable.",
					status: "unresolved",
					variant: "platform",
					metadata: [{
						label: "review",
						value: "needs-review"
					}],
					actions: /* @__PURE__ */ x(E, {
						variant: "secondary",
						onClick: () => void e?.onPlatformAction?.({
							action: "keep-unresolved",
							resource: J.caseId
						}),
						children: "Keep case unresolved"
					})
				}),
				/* @__PURE__ */ S("section", {
					className: "mt-6 border border-border bg-card p-4",
					children: [/* @__PURE__ */ x("p", {
						className: "mw-meta text-muted-foreground",
						children: "Canonical blockers"
					}), /* @__PURE__ */ S("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ x("span", {
							className: "border border-warning px-3 py-2 font-mono text-[10px] font-bold uppercase text-warning",
							children: "Person identity incomplete"
						}), /* @__PURE__ */ x("span", {
							className: "border border-primary px-3 py-2 font-mono text-[10px] font-bold uppercase text-primary",
							children: "AWS jurisdiction unresolved"
						})]
					})]
				}),
				/* @__PURE__ */ x("section", {
					className: "mt-6",
					children: /* @__PURE__ */ x(um, { repositories: J.repositories.map((e) => ({
						...e,
						queue: +(e.status === "degraded"),
						errors: 0
					})) })
				}),
				/* @__PURE__ */ x("section", {
					className: "mt-6",
					children: /* @__PURE__ */ x(dm, { submission: J.community.submission })
				}),
				/* @__PURE__ */ x("section", {
					className: "mt-6",
					children: /* @__PURE__ */ x(sm, {
						legal: J.legal,
						sources: [{
							id: "LAW-FIX-01",
							title: "Synthetic Cross-Border Movement Instrument",
							excerpt: "Fixture-only legal source for review workflow.",
							locator: "fixture/aws/0042/law-01"
						}]
					})
				}),
				/* @__PURE__ */ x("section", {
					className: "mt-6",
					children: /* @__PURE__ */ S("div", {
						className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
						children: [
							/* @__PURE__ */ x(K, {
								label: "Canonical blockers",
								value: "2",
								context: "must remain visible",
								delta: "0",
								tone: "warning"
							}),
							/* @__PURE__ */ x(K, {
								label: "Repositories",
								value: "5",
								context: "4 online / 1 degraded",
								delta: "1 degraded"
							}),
							/* @__PURE__ */ x(K, {
								label: "Open submissions",
								value: "1",
								context: "needs context",
								delta: "+1",
								tone: "warning"
							}),
							/* @__PURE__ */ x(K, {
								label: "Case state",
								value: "OPEN",
								context: "unresolved retained"
							})
						]
					})
				}),
				/* @__PURE__ */ S("section", {
					id: "audit",
					className: "mt-6 scroll-mt-24 border border-border bg-card",
					children: [
						/* @__PURE__ */ x("div", {
							className: "border-b border-border p-3",
							children: /* @__PURE__ */ x("p", {
								className: "mw-meta text-muted-foreground",
								children: "Audit trail"
							})
						}),
						/* @__PURE__ */ x(G, {
							timestamp: "05:30",
							actor: "fixture",
							action: "review.opened",
							resource: "MW-0042",
							result: "needs-review",
							traceId: "TRACE-0042-A"
						}),
						/* @__PURE__ */ x(G, {
							timestamp: "05:31",
							actor: "reviewer",
							action: "context.requested",
							resource: "SUB-0042-01",
							result: "pending",
							traceId: "TRACE-0042-B"
						}),
						/* @__PURE__ */ x(G, {
							timestamp: "05:32",
							actor: "reviewer",
							action: "review.unresolved",
							resource: "MW-0042",
							result: "open",
							traceId: "TRACE-0042-C"
						})
					]
				}),
				/* @__PURE__ */ S("div", {
					className: "sticky bottom-0 mt-6 flex flex-wrap gap-2 border-t border-border bg-background/95 py-3 backdrop-blur md:static md:bg-transparent",
					children: [
						/* @__PURE__ */ x(E, {
							variant: "destructive",
							onClick: () => void e?.onPlatformAction?.({
								action: "request-context",
								resource: J.caseId
							}),
							children: "Request context"
						}),
						/* @__PURE__ */ x(E, {
							variant: "secondary",
							onClick: () => void e?.onPlatformAction?.({
								action: "flag-record",
								resource: J.caseId
							}),
							children: "Flag record"
						}),
						/* @__PURE__ */ x(E, {
							variant: "secondary",
							onClick: () => void e?.onPlatformAction?.({
								action: "keep-unresolved",
								resource: J.caseId
							}),
							children: "Keep case unresolved"
						}),
						/* @__PURE__ */ x(E, {
							variant: "ghost",
							onClick: () => void e?.onPlatformAction?.({
								action: "return-to-queue",
								resource: J.caseId
							}),
							children: "Return to queue"
						})
					]
				})
			]
		})
	});
}
// src/components/dossier-header.tsx
function ev({ eyebrow: e, title: n, summary: r, recordId: i, status: a, metadata: o = [], actions: s, variant: c = "cinematic", className: l, assetFile: u = "svg/archive-dossier.svg" }) {
	let d = c === "cinematic";
	return /* @__PURE__ */ S("header", {
		className: t("relative isolate overflow-hidden border border-border bg-background", d ? "min-h-[320px] px-6 py-8 sm:min-h-[380px] sm:px-8 sm:py-10" : "px-5 py-6", l),
		children: [d ? /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ x(ie, {
			pack: "editorial",
			file: u,
			alt: "",
			"aria-hidden": "true",
			className: "absolute inset-0 -z-20 h-full w-full object-cover opacity-60"
		}), /* @__PURE__ */ x("div", {
			className: "absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(11,11,11,.98),rgba(11,11,11,.84)_52%,rgba(11,11,11,.48)),linear-gradient(0deg,rgba(11,11,11,.92),transparent_62%)]",
			"aria-hidden": "true"
		})] }) : null, /* @__PURE__ */ S("div", {
			className: t("relative grid gap-8", d && "lg:grid-cols-[minmax(0,1.5fr)_minmax(260px,.55fr)] lg:items-end"),
			children: [/* @__PURE__ */ S("div", { children: [
				/* @__PURE__ */ x("p", {
					className: "mw-eyebrow text-primary",
					children: e
				}),
				/* @__PURE__ */ x("h2", {
					className: t("mt-4 text-balance font-serif font-medium tracking-[-0.035em]", d ? "text-[clamp(2.8rem,6vw,5rem)] leading-[.92]" : "text-[clamp(2rem,4vw,3.5rem)] leading-[.96]"),
					children: n
				}),
				r ? /* @__PURE__ */ x("p", {
					className: "mw-reading mt-5 text-pretty text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7",
					children: r
				}) : null,
				i ? /* @__PURE__ */ x("p", {
					className: "mw-meta mt-5 text-subtle",
					children: i
				}) : null,
				s ? /* @__PURE__ */ x("div", {
					className: "mt-6 flex flex-wrap gap-2",
					children: s
				}) : null
			] }), a || o.length ? /* @__PURE__ */ S("aside", {
				className: "border border-border bg-background/70 p-4 backdrop-blur-md",
				"aria-label": "Dossier metadata",
				children: [a ? /* @__PURE__ */ x(L, {
					variant: a.variant ?? "neutral",
					children: a.label
				}) : null, /* @__PURE__ */ x("dl", {
					className: "mt-4 grid gap-3",
					children: o.map((e) => /* @__PURE__ */ S("div", {
						className: "grid gap-1 border-b border-border pb-3 last:border-b-0 last:pb-0",
						children: [/* @__PURE__ */ x("dt", {
							className: "mw-meta text-subtle",
							children: e.label
						}), /* @__PURE__ */ x("dd", {
							className: "m-0 text-sm text-foreground",
							children: e.value
						})]
					}, e.label))
				})]
			}) : null]
		})]
	});
}
// src/components/evidence-matrix.tsx
var tv = [
	{
		key: "support",
		label: "Support"
	},
	{
		key: "counter",
		label: "Counter"
	},
	{
		key: "context",
		label: "Context"
	},
	{
		key: "alternative",
		label: "Alternative"
	}
];
function nv({ rows: e, className: n, caption: r = "Claim by evidence matrix", onActivateRow: i }) {
	return /* @__PURE__ */ S("div", {
		className: t("max-h-[560px] overflow-auto border border-border bg-card", n),
		children: [/* @__PURE__ */ S("table", {
			className: "w-full min-w-[760px] border-separate border-spacing-0 text-left text-xs",
			children: [
				/* @__PURE__ */ x("caption", {
					className: "sr-only",
					children: r
				}),
				/* @__PURE__ */ x("thead", { children: /* @__PURE__ */ S("tr", { children: [
					/* @__PURE__ */ x("th", {
						className: "sticky left-0 top-0 z-30 min-w-[220px] border-b border-r border-border bg-panel px-3 py-3 mw-meta text-muted-foreground",
						children: "Claim"
					}),
					/* @__PURE__ */ x("th", {
						className: "sticky top-0 z-20 border-b border-border bg-panel px-3 py-3 mw-meta text-muted-foreground",
						children: "Epistemic"
					}),
					tv.map((e) => /* @__PURE__ */ x("th", {
						className: "sticky top-0 z-20 border-b border-border bg-panel px-3 py-3 mw-meta text-muted-foreground",
						children: e.label
					}, e.key)),
					/* @__PURE__ */ x("th", {
						className: "sticky top-0 z-20 border-b border-border bg-panel px-3 py-3 mw-meta text-muted-foreground",
						children: "Sources"
					})
				] }) }),
				/* @__PURE__ */ x("tbody", { children: e.map((e) => {
					let n = tv.map(({ key: t, label: n }) => `${e.values[t] ?? 0} ${n.toLowerCase()}`).join(", ");
					return /* @__PURE__ */ S("tr", {
						tabIndex: 0,
						"aria-label": `${e.label}. ${n}. ${e.sourceCount ?? 0} sources.`,
						onClick: () => i?.(e),
						onKeyDown: (t) => function(e, t, n) {
							n && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), n(t));
						}(t, e, i),
						className: t("group outline-none", i && "cursor-pointer", "focus-visible:[&>td]:bg-panel hover:[&>td]:bg-panel"),
						children: [
							/* @__PURE__ */ S("td", {
								className: "sticky left-0 z-10 border-b border-r border-border bg-card px-3 py-3 group-focus-visible:shadow-[inset_2px_0_var(--mw-brand-crimson)] group-hover:shadow-[inset_2px_0_var(--mw-brand-crimson)]",
								children: [/* @__PURE__ */ x("strong", {
									className: "block text-sm text-foreground",
									children: e.label
								}), e.context ? /* @__PURE__ */ x("small", {
									className: "mt-1 block text-[10px] leading-4 text-muted-foreground",
									children: e.context
								}) : null]
							}),
							/* @__PURE__ */ x("td", {
								className: "border-b border-border px-3 py-3 text-muted-foreground",
								children: e.epistemic ?? "—"
							}),
							tv.map(({ key: n }) => {
								let r = e.values[n] ?? 0;
								return /* @__PURE__ */ x("td", {
									className: "border-b border-border px-3 py-3",
									children: /* @__PURE__ */ x("span", {
										className: t("inline-flex h-7 min-w-7 items-center justify-center border border-border px-2 font-mono text-[10px]", r > 0 && "border-primary/50 bg-primary/10 text-foreground", r > 1 && "bg-primary/20", r > 2 && "bg-primary/30"),
										children: r
									})
								}, n);
							}),
							/* @__PURE__ */ x("td", {
								className: "border-b border-border px-3 py-3 font-mono text-[10px] text-muted-foreground",
								children: e.sourceCount ?? 0
							})
						]
					}, e.id);
				}) })
			]
		}), e.length === 0 ? /* @__PURE__ */ x("p", {
			className: "p-6 text-sm text-muted-foreground",
			children: "No evidence rows yet."
		}) : null]
	});
}
// src/components/observatory-section-nav.tsx
function rv({ items: e, label: n = "INDEX /", offset: r = 112, className: i }) {
	let [a, o] = T(e[0]?.id ?? "");
	return C(() => {
		let t = e.map((e) => document.getElementById(e.id)).filter(Boolean);
		if (!t.length || typeof IntersectionObserver > "u") return;
		let n = new IntersectionObserver((e) => {
			let t = e.filter((e) => e.isIntersecting).sort((e, t) => t.intersectionRatio - e.intersectionRatio)[0];
			t?.target.id && o(t.target.id);
		}, {
			rootMargin: `-${r}px 0px -68% 0px`,
			threshold: [
				0,
				.15,
				.4,
				.7
			]
		});
		return t.forEach((e) => n.observe(e)), () => n.disconnect();
	}, [e, r]), /* @__PURE__ */ S("nav", {
		"aria-label": "Observatory sections",
		className: t("sticky z-30 flex min-h-10 items-center gap-3 border border-border bg-background/95 px-3 backdrop-blur-md", i),
		style: { top: r - 48 },
		children: [/* @__PURE__ */ x("span", {
			className: "mw-meta shrink-0 text-subtle",
			children: n
		}), /* @__PURE__ */ x("div", {
			className: "flex min-w-0 flex-1 self-stretch overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
			children: e.map((e) => /* @__PURE__ */ x("a", {
				href: `#${e.id}`,
				"aria-current": a === e.id ? "location" : void 0,
				className: t("relative flex min-h-10 shrink-0 items-center px-3 font-mono text-[10px] text-muted-foreground no-underline transition hover:text-foreground", a === e.id && "text-foreground after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-primary"),
				children: e.label
			}, e.id))
		})]
	});
}
// src/components/provenance-rail.tsx
function iv({ nodes: e, orientation: n = "horizontal", className: r, description: i, onActivate: a }) {
	let o = n === "horizontal", s = i ?? e.map((e) => `${e.kind}: ${e.label}`).join(" → ");
	return /* @__PURE__ */ S("section", {
		className: t("border border-border bg-card p-4", r),
		"aria-label": "Provenance rail",
		children: [/* @__PURE__ */ x("div", {
			className: t("flex gap-3", o ? "items-stretch overflow-x-auto" : "flex-col"),
			children: e.map((n, r) => /* @__PURE__ */ S("div", {
				className: t("flex", o ? "items-center" : "flex-col"),
				children: [/* @__PURE__ */ S(E, {
					type: "button",
					onClick: () => a?.(n),
					className: t("grid min-h-20 min-w-[150px] grid-cols-[32px_1fr] items-center gap-3 border bg-background p-3 text-left", n.active ? "border-primary" : "border-border", n.unresolved && "border-dashed border-warning", n.external && "shadow-[inset_0_-2px_var(--mw-status-info)]"),
					children: [/* @__PURE__ */ x(f, {
						src: sh(ah[n.kind]),
						alt: "",
						"aria-hidden": "true",
						className: "h-8 w-8"
					}), /* @__PURE__ */ S("span", { children: [
						/* @__PURE__ */ x("span", {
							className: "mw-meta block text-primary",
							children: n.kind
						}),
						/* @__PURE__ */ x("strong", {
							className: "mt-1 block text-sm text-foreground",
							children: n.label
						}),
						n.detail ? /* @__PURE__ */ x("small", {
							className: "mt-1 block text-[10px] leading-4 text-muted-foreground",
							children: n.detail
						}) : null
					] })]
				}), r < e.length - 1 ? /* @__PURE__ */ x("span", {
					"aria-hidden": "true",
					className: t("shrink-0 text-primary", o ? "px-2 text-xl" : "self-center py-2"),
					children: "→"
				}) : null]
			}, n.id))
		}), /* @__PURE__ */ S("p", {
			className: "mt-3 border-t border-border pt-3 text-xs leading-5 text-muted-foreground",
			children: [
				/* @__PURE__ */ x("strong", {
					className: "text-foreground",
					children: "Text equivalent:"
				}),
				" ",
				s
			]
		})]
	});
}
// src/components/event-intelligence.tsx
var av = {
	event: 0,
	claim: 1,
	place: 1,
	artifact: 1,
	evidence: 2,
	uncertainty: 2,
	alternative: 2,
	source: 3,
	person: 3,
	story: 3,
	text: 3,
	law: 3,
	perspective: 3,
	relationship: 3
}, ov = [
	78,
	258,
	438,
	618
];
function sv({ nodes: e, edges: n, className: r, title: i = "Event intelligence topology", description: a = "Canonical event graph showing claims, evidence, sources, context and qualified external references." }) {
	let o = w(), s = w(), c = tt(() => {
		let t = /* @__PURE__ */ new Map();
		e.forEach((e) => {
			let n = av[e.kind];
			t.set(n, [...t.get(n) ?? [], e]);
		});
		let n = Math.max(1, ...Array.from(t.values()).map((e) => e.length)), r = Math.max(320, 112 + n * 76), i = /* @__PURE__ */ new Map();
		for (let [e, n] of t) {
			let t = (r - 120) / Math.max(1, n.length);
			n.forEach((n, r) => {
				i.set(n.id, {
					x: ov[e],
					y: 76 + t * (r + .5)
				});
			});
		}
		return {
			height: r,
			positions: i
		};
	}, [e]);
	return /* @__PURE__ */ S("section", {
		className: t("border border-border bg-card p-4", r),
		"aria-label": i,
		children: [/* @__PURE__ */ S("svg", {
			viewBox: `0 0 760 ${c.height}`,
			className: "h-auto min-h-[300px] w-full",
			role: "img",
			"aria-labelledby": `${o} ${s}`,
			children: [
				/* @__PURE__ */ x("title", {
					id: o,
					children: i
				}),
				/* @__PURE__ */ x("desc", {
					id: s,
					children: a
				}),
				/* @__PURE__ */ S("g", {
					"aria-hidden": "true",
					children: [n.map((e) => {
						let t = c.positions.get(e.from), n = c.positions.get(e.to);
						return !t || !n ? null : /* @__PURE__ */ S("g", { children: [/* @__PURE__ */ x("line", {
							x1: t.x + 64,
							y1: t.y,
							x2: n.x - 64,
							y2: n.y,
							stroke: "var(--mw-border-strong)",
							strokeWidth: "1.5",
							strokeDasharray: e.status === "hypothesis" || e.status === "unresolved" ? "5 4" : void 0
						}), /* @__PURE__ */ x("text", {
							x: (t.x + n.x) / 2,
							y: (t.y + n.y) / 2 - 5,
							textAnchor: "middle",
							fill: "var(--mw-text-secondary)",
							fontSize: "8",
							fontFamily: "IBM Plex Mono, monospace",
							children: e.label.replaceAll("_", " ")
						})] }, e.id);
					}), e.map((e) => {
						let t = c.positions.get(e.id);
						if (!t) return null;
						let n = e.kind === "event";
						return /* @__PURE__ */ S("g", {
							transform: `translate(${t.x - 64} ${t.y - 26})`,
							children: [
								/* @__PURE__ */ x("rect", {
									width: "128",
									height: "52",
									rx: "6",
									fill: "var(--mw-surface-page)",
									stroke: n ? "var(--mw-brand-crimson-ui)" : "var(--mw-border-strong)",
									strokeWidth: n ? "2" : "1",
									strokeDasharray: e.external ? "5 4" : void 0
								}),
								/* @__PURE__ */ x("text", {
									x: "10",
									y: "17",
									fill: n ? "var(--mw-brand-crimson-ui)" : "var(--mw-text-secondary)",
									fontSize: "8",
									fontFamily: "IBM Plex Mono, monospace",
									children: e.kind.toUpperCase()
								}),
								/* @__PURE__ */ x("text", {
									x: "10",
									y: "34",
									fill: "var(--mw-text-primary)",
									fontSize: "9",
									fontFamily: "IBM Plex Mono, monospace",
									children: e.label.length > 18 ? e.label.slice(0, 17) + "…" : e.label
								}),
								e.confidence == null ? null : /* @__PURE__ */ S("text", {
									x: "118",
									y: "17",
									textAnchor: "end",
									fill: "var(--mw-text-secondary)",
									fontSize: "8",
									fontFamily: "IBM Plex Mono, monospace",
									children: [Math.round(e.confidence * 100), "%"]
								})
							]
						}, e.id);
					})]
				})
			]
		}), /* @__PURE__ */ S("div", {
			className: "mt-4 border-t border-border pt-4",
			children: [/* @__PURE__ */ x("p", {
				className: "mw-meta text-foreground",
				children: "Text equivalent"
			}), /* @__PURE__ */ x("ul", {
				className: "mt-2 grid gap-1 text-xs leading-5 text-muted-foreground",
				children: n.map((t) => {
					let n = e.find((e) => e.id === t.from), r = e.find((e) => e.id === t.to);
					if (!n || !r) return null;
					let i = t.confidence == null ? "" : ` · ${Math.round(t.confidence * 100)}%`, a = t.status ? ` · ${t.status}` : "";
					return /* @__PURE__ */ S("li", { children: [
						/* @__PURE__ */ x("strong", {
							className: "text-foreground",
							children: n.label
						}),
						" → ",
						t.label.replaceAll("_", " "),
						" → ",
						/* @__PURE__ */ x("strong", {
							className: "text-foreground",
							children: r.label
						}),
						a,
						i
					] }, t.id);
				})
			})]
		})]
	});
}
function cv({ confidence: e, scope: n, uncertainty: r, alternatives: i, status: a, className: o }) {
	let s = Math.round(Math.max(0, Math.min(1, e)) * 100);
	return /* @__PURE__ */ S("section", {
		className: t("border border-border bg-card p-4", o),
		"aria-label": "Historicity and uncertainty",
		children: [
			/* @__PURE__ */ S("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("p", {
					className: "mw-meta text-primary",
					children: "Historicity confidence"
				}), /* @__PURE__ */ S("strong", {
					className: "mt-1 block font-serif text-4xl font-medium text-foreground",
					children: [s, "%"]
				})] }), a ? /* @__PURE__ */ x("span", {
					className: "mw-meta border border-border px-2 py-1 text-foreground",
					children: a.replaceAll("_", " ")
				}) : null]
			}),
			/* @__PURE__ */ x("div", {
				className: "mt-4 h-3 overflow-hidden rounded-full border border-border bg-background",
				role: "progressbar",
				"aria-label": "Historicity confidence",
				"aria-valuemin": 0,
				"aria-valuemax": 100,
				"aria-valuenow": s,
				children: /* @__PURE__ */ x("div", {
					className: "h-full bg-primary",
					style: { width: `${s}%` }
				})
			}),
			/* @__PURE__ */ S("p", {
				className: "mt-3 text-sm leading-6 text-foreground",
				children: [
					/* @__PURE__ */ x("strong", { children: "Scope:" }),
					" ",
					n
				]
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-4 grid gap-3 md:grid-cols-2",
				children: [/* @__PURE__ */ S("div", {
					className: "border border-dashed border-border p-3",
					children: [/* @__PURE__ */ S("p", {
						className: "mw-meta text-foreground",
						children: ["Uncertainty · ", r.length]
					}), /* @__PURE__ */ x("ul", {
						className: "mt-2 grid gap-2 text-xs leading-5 text-muted-foreground",
						children: r.map((e) => /* @__PURE__ */ x("li", { children: e }, e))
					})]
				}), /* @__PURE__ */ S("div", {
					className: "border border-border p-3",
					children: [/* @__PURE__ */ S("p", {
						className: "mw-meta text-foreground",
						children: ["Alternatives · ", i.length]
					}), /* @__PURE__ */ x("ul", {
						className: "mt-2 grid gap-2 text-xs leading-5 text-muted-foreground",
						children: i.map((e) => /* @__PURE__ */ x("li", { children: e }, e))
					})]
				})]
			}),
			/* @__PURE__ */ x("p", {
				className: "mw-meta mt-4 text-muted-foreground",
				children: "Confidence is scoped evidence assessment, not a universal truth score."
			})
		]
	});
}
// src/components/textual-intelligence.tsx
function lv(e) {
	switch (e) {
		case "available": return "verified";
		case "partial": return "partial";
		case "restricted": return "restricted";
		case "candidate": return "info";
		case "unresolved":
		case "missing": return "unresolved";
		default: return "neutral";
	}
}
function uv({ items: e, title: n = "Canonical textual hierarchy", description: r = "Ordered textual identities. Each node remains a distinct record.", className: i, empty: a }) {
	return /* @__PURE__ */ S("section", {
		className: t("border border-border bg-card", i),
		"aria-label": n,
		children: [/* @__PURE__ */ S("div", {
			className: "border-b border-border p-4",
			children: [/* @__PURE__ */ x("p", {
				className: "mw-meta text-primary",
				children: n
			}), /* @__PURE__ */ x("p", {
				className: "mt-2 max-w-3xl text-xs leading-5 text-muted-foreground",
				children: r
			})]
		}), e.length ? /* @__PURE__ */ x("ol", {
			className: "grid list-none gap-0 p-0 md:grid-cols-2 xl:grid-cols-3",
			"aria-label": n + " levels",
			children: e.map((t, n) => /* @__PURE__ */ S("li", {
				className: "relative min-w-0 border-b border-border p-4 md:border-r xl:min-h-44",
				children: [
					/* @__PURE__ */ S("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ S("span", {
							className: "mw-meta text-muted-foreground",
							children: [
								String(n + 1).padStart(2, "0"),
								" / ",
								t.kind.replaceAll("_", " ")
							]
						}), /* @__PURE__ */ x(L, {
							variant: lv(t.state),
							children: t.state ?? "record"
						})]
					}),
					/* @__PURE__ */ x("strong", {
						className: "mt-4 block break-words text-base leading-5 text-foreground",
						children: t.label ?? t.id
					}),
					/* @__PURE__ */ x("code", {
						className: "mt-2 block break-all font-mono text-[10px] leading-4 text-primary",
						children: t.id
					}),
					t.detail ? /* @__PURE__ */ x("p", {
						className: "mt-3 text-xs leading-5 text-muted-foreground",
						children: t.detail
					}) : null,
					t.metadata?.length ? /* @__PURE__ */ x("dl", {
						className: "mt-4 grid gap-2 border-t border-border pt-3",
						children: t.metadata.map((e) => /* @__PURE__ */ S("div", {
							className: "grid grid-cols-[88px_1fr] gap-2",
							children: [/* @__PURE__ */ x("dt", {
								className: "mw-meta text-muted-foreground",
								children: e.label
							}), /* @__PURE__ */ x("dd", {
								className: "m-0 break-words text-xs text-foreground",
								children: e.value
							})]
						}, e.label + ":" + e.value))
					}) : null,
					n < e.length - 1 ? /* @__PURE__ */ x("span", {
						className: "absolute -right-[6px] top-1/2 z-10 hidden h-3 w-3 -translate-y-1/2 rotate-45 border-r border-t border-border bg-card xl:block",
						"aria-hidden": "true"
					}) : null
				]
			}, t.id))
		}) : /* @__PURE__ */ x("div", {
			className: "p-4 text-sm text-muted-foreground",
			children: a ?? "No textual hierarchy records are available."
		})]
	});
}
function dv({ lanes: e, title: n = "Parallel exact-text lanes", description: r = "Source and translation content remain separate records.", className: i }) {
	return /* @__PURE__ */ S("section", {
		className: t("border border-border bg-card", i),
		"aria-label": n,
		children: [/* @__PURE__ */ S("div", {
			className: "border-b border-border p-4",
			children: [/* @__PURE__ */ x("p", {
				className: "mw-meta text-primary",
				children: n
			}), /* @__PURE__ */ x("p", {
				className: "mt-2 text-xs leading-5 text-muted-foreground",
				children: r
			})]
		}), /* @__PURE__ */ S("div", {
			className: "grid gap-3 p-3",
			children: [e.map((e) => {
				let t = typeof e.text == "string" && e.text.length > 0, n = e.state ?? (t ? "available" : "missing");
				return /* @__PURE__ */ S("article", {
					className: "border border-border bg-background",
					children: [
						/* @__PURE__ */ S("header", {
							className: "flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3",
							children: [/* @__PURE__ */ S("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ x(L, {
										variant: lv(n),
										children: n
									}),
									/* @__PURE__ */ x(L, {
										variant: "neutral",
										children: e.language
									}),
									/* @__PURE__ */ x(L, {
										variant: "info",
										children: e.representation
									})
								]
							}), /* @__PURE__ */ x("span", {
								className: "mw-meta text-muted-foreground",
								children: e.script ?? "script n/a"
							})]
						}),
						t ? /* @__PURE__ */ x("p", {
							className: "m-0 px-5 py-6 text-lg leading-8 text-foreground md:text-xl",
							lang: e.language,
							dir: e.direction ? e.direction : e.script === "Arab" || e.script === "Hebr" ? "rtl" : "ltr",
							children: e.text
						}) : /* @__PURE__ */ S("div", {
							className: "px-5 py-6",
							role: "status",
							children: [/* @__PURE__ */ x("strong", {
								className: "text-sm text-foreground",
								children: e.label ?? "Exact text unavailable"
							}), /* @__PURE__ */ x("p", {
								className: "mt-2 text-xs leading-5 text-muted-foreground",
								children: "No text value was supplied for this content record."
							})]
						}),
						/* @__PURE__ */ S("footer", {
							className: "grid gap-2 border-t border-border px-4 py-3",
							children: [
								/* @__PURE__ */ x("code", {
									className: "break-all font-mono text-[10px] leading-4 text-primary",
									children: e.id
								}),
								e.artifact ? /* @__PURE__ */ S("span", {
									className: "break-all text-[10px] text-muted-foreground",
									children: ["Artifact · ", e.artifact]
								}) : null,
								e.provenance ? /* @__PURE__ */ S("span", {
									className: "break-all text-[10px] text-muted-foreground",
									children: ["Provenance · ", e.provenance]
								}) : null
							]
						})
					]
				}, e.id);
			}), e.length ? null : /* @__PURE__ */ x("p", {
				className: "m-0 p-2 text-sm text-muted-foreground",
				children: "No content lanes are available."
			})]
		})]
	});
}
function ey({ records: e, title: n = "Source, integrity & rights", description: r = "Source metadata is displayed only when declared by the record.", className: i }) {
	return /* @__PURE__ */ S("section", {
		className: t("border border-border bg-card", i),
		"aria-label": n,
		children: [/* @__PURE__ */ S("div", {
			className: "border-b border-border p-4",
			children: [/* @__PURE__ */ x("p", {
				className: "mw-meta text-primary",
				children: n
			}), /* @__PURE__ */ x("p", {
				className: "mt-2 text-xs leading-5 text-muted-foreground",
				children: r
			})]
		}), /* @__PURE__ */ S("div", {
			className: "grid md:grid-cols-2",
			children: [e.map((e) => /* @__PURE__ */ S("article", {
				className: "min-w-0 border-b border-border p-4 md:border-r",
				children: [
					/* @__PURE__ */ S("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ x(L, {
							variant: lv(e.state),
							children: e.state ?? "declared"
						}), /* @__PURE__ */ x("span", {
							className: "mw-meta text-muted-foreground",
							children: e.availability ?? "availability n/a"
						})]
					}),
					/* @__PURE__ */ x("strong", {
						className: "mt-4 block text-sm text-foreground",
						children: e.label ?? e.id
					}),
					/* @__PURE__ */ x("code", {
						className: "mt-2 block break-all font-mono text-[10px] leading-4 text-primary",
						children: e.id
					}),
					/* @__PURE__ */ x("dl", {
						className: "mt-4 grid gap-2",
						children: [
							["Revision", e.revision],
							["SHA-256", e.sha256],
							["Rights", e.rights],
							["License", e.license],
							["Source", e.sourceReference]
						].filter((e) => !!e[1]).map(([e, t]) => /* @__PURE__ */ S("div", {
							className: "grid grid-cols-[84px_1fr] gap-2 border-t border-border pt-2",
							children: [/* @__PURE__ */ x("dt", {
								className: "mw-meta text-muted-foreground",
								children: e
							}), /* @__PURE__ */ x("dd", {
								className: "m-0 break-all text-xs leading-5 text-foreground",
								children: t
							})]
						}, e))
					})
				]
			}, e.id)), e.length ? null : /* @__PURE__ */ x("p", {
				className: "m-0 p-4 text-sm text-muted-foreground",
				children: "No source or rights records are available."
			})]
		})]
	});
}
function ty({ relations: e, title: n = "Explicit textual relations", description: r = "Relation type, method and provenance remain inspectable. Visual proximity does not imply identity.", className: i }) {
	return /* @__PURE__ */ S("section", {
		className: t("border border-border bg-card", i),
		"aria-label": n,
		children: [/* @__PURE__ */ S("div", {
			className: "border-b border-border p-4",
			children: [/* @__PURE__ */ x("p", {
				className: "mw-meta text-primary",
				children: n
			}), /* @__PURE__ */ x("p", {
				className: "mt-2 text-xs leading-5 text-muted-foreground",
				children: r
			})]
		}), /* @__PURE__ */ S("div", {
			className: "grid gap-3 p-3",
			children: [e.map((e) => /* @__PURE__ */ S("article", {
				className: "border border-border bg-background p-4",
				children: [
					/* @__PURE__ */ S("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ x(L, {
							variant: lv(e.state),
							children: e.state ?? "asserted"
						}), /* @__PURE__ */ x(L, {
							variant: "info",
							children: e.relation.replaceAll("_", " ")
						})]
					}),
					/* @__PURE__ */ S("div", {
						className: "mt-4 grid items-center gap-3 md:grid-cols-[1fr_auto_1fr]",
						children: [
							/* @__PURE__ */ x("code", {
								className: "break-all border border-border p-3 font-mono text-[10px] leading-4 text-foreground",
								children: e.subject
							}),
							/* @__PURE__ */ x("span", {
								className: "mw-meta text-center text-primary",
								"aria-hidden": "true",
								children: "→"
							}),
							/* @__PURE__ */ x("code", {
								className: "break-all border border-border p-3 font-mono text-[10px] leading-4 text-foreground",
								children: e.object
							})
						]
					}),
					/* @__PURE__ */ S("p", {
						className: "sr-only",
						children: [
							e.subject,
							" ",
							e.relation.replaceAll("_", " "),
							" ",
							e.object
						]
					}),
					e.method ? /* @__PURE__ */ S("p", {
						className: "mt-3 text-xs leading-5 text-muted-foreground",
						children: ["Method · ", e.method]
					}) : null,
					e.evidence?.length ? /* @__PURE__ */ S("p", {
						className: "mt-2 break-all text-[10px] leading-5 text-muted-foreground",
						children: ["Evidence · ", e.evidence.join(" · ")]
					}) : null,
					e.provenance ? /* @__PURE__ */ S("p", {
						className: "mt-2 break-all text-[10px] leading-5 text-muted-foreground",
						children: ["Provenance · ", e.provenance]
					}) : null
				]
			}, e.id)), e.length ? null : /* @__PURE__ */ x("p", {
				className: "m-0 p-2 text-sm text-muted-foreground",
				children: "No explicit textual relations are available."
			})]
		})]
	});
}
var ny = {
	schemaVersion: 1,
	rule: "Application data statuses resolve to a semantic visual state. Consumers must show the original text label as well as the visual state; color alone is insufficient.",
	defaultVariant: "neutral",
	variants: {
		attested: "verified",
		canonical: "verified",
		verified: "verified",
		supported: "supported",
		strongly_supported: "supported",
		supported_as_documentary_attestation: "supported",
		supports: "supported",
		reviewed: "supported",
		primary: "verified",
		high: "supported",
		probable: "partial",
		plausible: "partial",
		partial: "partial",
		contextualizes: "partial",
		candidate: "partial",
		medium: "partial",
		disputed: "disputed",
		contradicted: "disputed",
		contradicts: "disputed",
		rejected: "disputed",
		unresolved: "unresolved",
		unresolved_uncertainty: "unresolved",
		alternative_explanation: "unresolved",
		unverified: "unresolved",
		indeterminate: "unresolved",
		anonymous: "unresolved",
		conflated: "contested",
		legendary: "contested",
		discovery_only: "info",
		unknown: "neutral"
	}
}, ry = ny.variants, iy = ny;
function ay(e) {
	return e ? ry[e] ?? ny.defaultVariant : ny.defaultVariant;
}
// src/components/confidence-meter.tsx
function oy({ value: e, label: n = "Confidence", detail: r, className: i }) {
	let a = Math.round(Math.max(0, Math.min(1, Number.isFinite(e) ? e : 0)) * 100);
	return /* @__PURE__ */ S("div", {
		className: t("grid gap-2", i),
		children: [
			/* @__PURE__ */ S("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ x("span", {
					className: "mw-meta text-muted-foreground",
					children: n
				}), /* @__PURE__ */ S("strong", {
					className: "font-mono text-xs text-foreground",
					children: [a, "%"]
				})]
			}),
			/* @__PURE__ */ x("div", {
				role: "meter",
				"aria-label": n,
				"aria-valuemin": 0,
				"aria-valuemax": 100,
				"aria-valuenow": a,
				"aria-valuetext": `${a}%`,
				className: "h-2 overflow-hidden border border-border bg-panel",
				children: /* @__PURE__ */ x("span", {
					className: "block h-full bg-current text-success",
					style: { width: `${a}%` }
				})
			}),
			r ? /* @__PURE__ */ x("p", {
				className: "text-xs leading-5 text-muted-foreground",
				children: r
			}) : null
		]
	});
}
// src/components/qualified-reference.tsx
function sy({ value: e, href: n, compact: r = !1, className: i }) {
	let a = to(e), o = /* @__PURE__ */ S("span", {
		className: t("inline-grid gap-1", r ? "grid-cols-[auto_1fr] items-center gap-x-2" : "", i),
		children: [
			a ? /* @__PURE__ */ x(L, {
				variant: "info",
				children: a.domain
			}) : /* @__PURE__ */ x(L, {
				variant: "neutral",
				children: "REFERENCE"
			}),
			/* @__PURE__ */ x("code", {
				className: "break-all text-[10px] text-foreground",
				children: e
			}),
			!r && a ? /* @__PURE__ */ S("small", {
				className: "font-mono text-[9px] uppercase tracking-[0.08em] text-muted-foreground",
				children: [
					a.repository,
					" · ",
					a.kind
				]
			}) : null
		]
	});
	return n ? /* @__PURE__ */ x("a", {
		href: n,
		className: "mw-link no-underline",
		children: o
	}) : o;
}
// src/components/record-field-grid.tsx
function cy(e) {
	return e.replaceAll("_", " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function ly(e, t) {
	return e == null || e === "" ? /* @__PURE__ */ x("span", {
		className: "text-muted-foreground",
		children: "—"
	}) : typeof e == "boolean" ? e ? "Yes" : "No" : typeof e == "number" ? Number.isInteger(e) ? String(e) : e.toFixed(2) : typeof e == "string" ? function(e) {
		return /^[a-z][a-z0-9-]*:.+$/i.test(e);
	}(e) ? /* @__PURE__ */ x(sy, {
		value: e,
		href: t?.(e)
	}) : /* @__PURE__ */ x("span", {
		className: "break-words",
		children: e
	}) : Array.isArray(e) ? e.length ? /* @__PURE__ */ x("div", {
		className: "grid gap-2",
		children: e.map((e, n) => /* @__PURE__ */ x("div", {
			className: "border-l border-border pl-3",
			children: ly(e, t)
		}, typeof e == "string" ? e : n))
	}) : /* @__PURE__ */ x("span", {
		className: "text-muted-foreground",
		children: "None recorded"
	}) : typeof e == "object" ? /* @__PURE__ */ x("dl", {
		className: "grid gap-2",
		children: Object.entries(e).map(([e, n]) => /* @__PURE__ */ S("div", {
			className: "grid gap-1 border-l border-border pl-3",
			children: [/* @__PURE__ */ x("dt", {
				className: "mw-meta text-muted-foreground",
				children: cy(e)
			}), /* @__PURE__ */ x("dd", {
				className: "m-0 text-sm leading-6 text-foreground",
				children: ly(n, t)
			})]
		}, e))
	}) : String(e);
}
function uy({ record: e, labels: n = {}, exclude: r = [], className: i, referenceHref: a, emptyLabel: o = "No fields recorded." }) {
	let s = new Set(r), c = Object.entries(e).filter(([e]) => !s.has(e));
	return /* @__PURE__ */ S("dl", {
		className: t("grid gap-px border border-border bg-border sm:grid-cols-2 xl:grid-cols-3", i),
		children: [c.map(([e, t]) => /* @__PURE__ */ S("div", {
			className: "min-w-0 bg-card p-4",
			children: [/* @__PURE__ */ x("dt", {
				className: "mw-meta text-muted-foreground",
				children: n[e] ?? cy(e)
			}), /* @__PURE__ */ x("dd", {
				className: "m-0 mt-2 text-sm leading-6 text-foreground",
				children: ly(t, a)
			})]
		}, e)), c.length ? null : /* @__PURE__ */ x("div", {
			className: "bg-card p-4 text-sm text-muted-foreground",
			children: o
		})]
	});
}
// src/components/research-domain-ownership-map.tsx
var dy = [
	{
		x: 84,
		y: 78
	},
	{
		x: 354,
		y: 54
	},
	{
		x: 624,
		y: 78
	},
	{
		x: 84,
		y: 356
	},
	{
		x: 354,
		y: 380
	},
	{
		x: 624,
		y: 356
	}
], e2 = Object.keys(M).filter((e) => e !== "RELATIONSHIP");
function t2({ className: e, title: n = "Research domain ownership", description: r = "Six canonical research domains connect through the reviewed relationship layer while retaining their canonical repository ownership." }) {
	let i = w(), a = `${i}-title`, o = `${i}-description`, s = M.RELATIONSHIP;
	return /* @__PURE__ */ S("figure", {
		className: t("border border-border bg-card p-4", e),
		children: [/* @__PURE__ */ S("svg", {
			viewBox: "0 0 960 540",
			className: "h-auto w-full",
			role: "img",
			"aria-labelledby": `${a} ${o}`,
			children: [
				/* @__PURE__ */ x("title", {
					id: a,
					children: n
				}),
				/* @__PURE__ */ x("desc", {
					id: o,
					children: r
				}),
				/* @__PURE__ */ x("defs", { children: /* @__PURE__ */ x("pattern", {
					id: `${i}-grid`,
					width: "32",
					height: "32",
					patternUnits: "userSpaceOnUse",
					children: /* @__PURE__ */ x("path", {
						d: "M32 0H0V32",
						fill: "none",
						stroke: "var(--mw-border-default)",
						strokeWidth: "1"
					})
				}) }),
				/* @__PURE__ */ x("rect", {
					width: "960",
					height: "540",
					fill: "var(--mw-surface-page)"
				}),
				/* @__PURE__ */ x("rect", {
					width: "960",
					height: "540",
					fill: `url(#${i}-grid)`,
					opacity: ".45"
				}),
				/* @__PURE__ */ x("g", {
					fill: "none",
					stroke: "var(--mw-border-strong)",
					strokeWidth: "2",
					"aria-hidden": "true",
					children: dy.map((e, t) => /* @__PURE__ */ x("line", {
						x1: "480",
						y1: "270",
						x2: e.x + 126,
						y2: e.y + 66
					}, e2[t]))
				}),
				e2.map((e, t) => {
					let n = M[e], r = dy[t];
					return /* @__PURE__ */ S("g", {
						transform: `translate(${r.x} ${r.y})`,
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ x("rect", {
								width: "252",
								height: "132",
								rx: "12",
								fill: "var(--mw-surface-raised)",
								stroke: "var(--mw-border-strong)",
								strokeWidth: "2"
							}),
							/* @__PURE__ */ x("text", {
								x: "20",
								y: "40",
								fill: "var(--mw-text-primary)",
								fontFamily: "Inter Tight, Inter, Arial, sans-serif",
								fontSize: "24",
								fontWeight: "800",
								children: e
							}),
							/* @__PURE__ */ x("text", {
								x: "20",
								y: "72",
								fill: "var(--mw-text-secondary)",
								fontFamily: "IBM Plex Mono, monospace",
								fontSize: "13",
								children: n.repository
							}),
							/* @__PURE__ */ x("text", {
								x: "20",
								y: "100",
								fill: "var(--mw-brand-crimson)",
								fontFamily: "IBM Plex Mono, monospace",
								fontSize: "12",
								children: n.prefix
							})
						]
					}, e);
				}),
				/* @__PURE__ */ S("g", {
					transform: "translate(372 210)",
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ x("rect", {
							width: "216",
							height: "120",
							rx: "14",
							fill: "var(--mw-surface-raised)",
							stroke: "var(--mw-brand-crimson)",
							strokeWidth: "3"
						}),
						/* @__PURE__ */ x("text", {
							x: "108",
							y: "38",
							textAnchor: "middle",
							fill: "var(--mw-brand-crimson)",
							fontFamily: "IBM Plex Mono, monospace",
							fontSize: "11",
							fontWeight: "700",
							letterSpacing: "2",
							children: "RELATIONSHIP LAYER"
						}),
						/* @__PURE__ */ x("text", {
							x: "108",
							y: "72",
							textAnchor: "middle",
							fill: "var(--mw-text-primary)",
							fontFamily: "Inter Tight, Inter, Arial, sans-serif",
							fontSize: "25",
							fontWeight: "800",
							children: "CORRELATION"
						}),
						/* @__PURE__ */ S("text", {
							x: "108",
							y: "98",
							textAnchor: "middle",
							fill: "var(--mw-text-secondary)",
							fontFamily: "IBM Plex Mono, monospace",
							fontSize: "10",
							children: [
								s.repository,
								" · ",
								s.prefix
							]
						})
					]
				})
			]
		}), /* @__PURE__ */ S("figcaption", {
			className: "mt-4 border-t border-border pt-4",
			children: [
				/* @__PURE__ */ x("p", {
					className: "mw-meta text-foreground",
					children: "Text equivalent"
				}),
				/* @__PURE__ */ x("p", {
					className: "mt-2 text-sm leading-6 text-muted-foreground",
					children: r
				}),
				/* @__PURE__ */ S("ul", {
					className: "mt-3 grid gap-2 md:grid-cols-2",
					children: [e2.map((e) => {
						let t = M[e];
						return /* @__PURE__ */ S("li", {
							className: "border border-border bg-background p-3 text-xs leading-5",
							children: [/* @__PURE__ */ x("strong", {
								className: "text-foreground",
								children: e
							}), /* @__PURE__ */ S("span", {
								className: "block text-muted-foreground",
								children: [
									t.repository,
									" · ",
									t.prefix
								]
							})]
						}, e);
					}), /* @__PURE__ */ S("li", {
						className: "border border-primary bg-background p-3 text-xs leading-5",
						children: [/* @__PURE__ */ x("strong", {
							className: "text-foreground",
							children: "RELATIONSHIP"
						}), /* @__PURE__ */ S("span", {
							className: "block text-muted-foreground",
							children: [
								s.repository,
								" · ",
								s.prefix
							]
						})]
					})]
				})
			]
		})]
	});
}
// src/contracts/perspective-intelligence.ts
var n2 = [
	"visual separation is not truth distance",
	"geographic coverage is not population weight",
	"divergence is not a truth score",
	"signal movement is not underlying event truth",
	"reaction type is not event status",
	"coverage quality is not evidence strength"
];
function Q(e) {
	return Math.max(0, Math.min(1, Number.isFinite(e) ? e : 0));
}
// src/components/perspective-intelligence.tsx
var r2 = {
	SUPPORT: "support",
	OPPOSE: "oppose",
	QUESTIONING: "questioning",
	MIXED: "mixed",
	NEUTRAL: "neutral",
	UNKNOWN: "unknown"
};
function $(e) {
	return `${Math.round(Q(e) * 100)}%`;
}
function i2({ phenomenon: e, perspectives: t, className: n = "" }) {
	let r = Math.max(1, t.length), i = {
		x: 50,
		y: 50
	};
	return /* @__PURE__ */ S("section", {
		className: `mw-perspective-constellation ${n}`.trim(),
		"aria-label": "Perspective constellation",
		children: [/* @__PURE__ */ x("div", {
			className: "mw-perspective-constellation__canvas",
			children: /* @__PURE__ */ S("svg", {
				viewBox: "0 0 100 100",
				role: "img",
				"aria-label": `${t.length} perspectives surrounding ${e}`,
				children: [
					/* @__PURE__ */ S("title", { children: ["Perspective constellation for ", e] }),
					/* @__PURE__ */ x("defs", { children: /* @__PURE__ */ S("radialGradient", {
						id: "mw-perspective-core",
						cx: "50%",
						cy: "50%",
						r: "50%",
						children: [/* @__PURE__ */ x("stop", {
							offset: "0%",
							stopColor: "var(--mw-perspective-violet)",
							stopOpacity: ".42"
						}), /* @__PURE__ */ x("stop", {
							offset: "100%",
							stopColor: "var(--mw-perspective-violet)",
							stopOpacity: ".04"
						})]
					}) }),
					/* @__PURE__ */ x("circle", {
						cx: "50",
						cy: "50",
						r: "15",
						fill: "url(#mw-perspective-core)",
						stroke: "var(--mw-perspective-violet)",
						strokeWidth: ".55"
					}),
					t.map((e, t) => {
						let n = Math.PI * 2 * t / r - Math.PI / 2, a = i.x + Math.cos(n) * 39, o = i.y + Math.sin(n) * 39, s = Q(e.salience ?? .5);
						return /* @__PURE__ */ S("g", { children: [
							/* @__PURE__ */ x("line", {
								x1: "50",
								y1: "50",
								x2: a,
								y2: o,
								stroke: "var(--mw-perspective-edge)",
								strokeWidth: .15 + s * .24,
								opacity: .35 + s * .5
							}),
							/* @__PURE__ */ x("circle", {
								cx: a,
								cy: o,
								r: 2.5 + s * 1.9,
								className: `mw-perspective-dot mw-perspective-dot--${r2[e.position] ?? "unknown"}`
							}),
							/* @__PURE__ */ x("text", {
								x: a,
								y: o + 6.2,
								textAnchor: "middle",
								className: "mw-perspective-svg-label",
								children: e.actorType
							})
						] }, e.id);
					}),
					/* @__PURE__ */ x("text", {
						x: "50",
						y: "49",
						textAnchor: "middle",
						className: "mw-perspective-svg-core",
						children: "PHENOMENON"
					}),
					/* @__PURE__ */ x("text", {
						x: "50",
						y: "53",
						textAnchor: "middle",
						className: "mw-perspective-svg-sub",
						children: "MANY VIEWS"
					})
				]
			})
		}), /* @__PURE__ */ x("div", {
			className: "mw-perspective-constellation__legend",
			children: t.map((e) => /* @__PURE__ */ S("article", { children: [/* @__PURE__ */ x("i", { className: `mw-perspective-legend-dot mw-perspective-legend-dot--${r2[e.position] ?? "unknown"}` }), /* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("strong", { children: e.label }), /* @__PURE__ */ S("span", { children: [
				e.actorType,
				" · ",
				e.position,
				e.framing ? ` · ${e.framing}` : ""
			] })] })] }, e.id))
		})]
	});
}
var a2 = {
	GLOBAL: [50, 46],
	"US-NY": [25, 34],
	"US-TX": [22, 42],
	US: [24, 37],
	ID: [77, 58],
	EU: [51, 31],
	GB: [48, 28],
	IN: [69, 45],
	CN: [76, 38],
	JP: [84, 38],
	BR: [36, 62],
	ZA: [57, 70],
	AU: [84, 70]
};
function o2({ points: e, className: t = "" }) {
	let n = Math.max(1, ...e.map((e) => e.count));
	return /* @__PURE__ */ S("section", {
		className: `mw-perspective-geo ${t}`.trim(),
		"aria-label": "Perspective geography coverage",
		children: [/* @__PURE__ */ S("svg", {
			viewBox: "0 0 100 58",
			role: "img",
			children: [
				/* @__PURE__ */ x("title", { children: "Geographic coverage of perspective observations" }),
				/* @__PURE__ */ x("path", {
					className: "mw-perspective-world",
					d: "M7 22 15 16 25 18 29 24 23 28 17 26 12 30 7 27ZM27 31 31 29 35 35 32 43 29 48 26 39ZM40 16 49 13 58 16 62 21 57 24 51 23 46 25 40 22ZM49 26 55 26 58 32 56 42 52 48 49 40 47 32ZM59 15 68 13 79 16 87 20 94 25 90 30 81 29 75 33 68 29 62 23ZM84 40 89 38 95 42 92 48 87 49 83 45Z"
				}),
				e.map((e, t) => {
					let r = a2[e.label] ?? [12 + t * 13 % 76, 18 + t * 11 % 34], i = e.x ?? r[0], a = e.y ?? r[1], o = 1.3 + e.count / n * 2.5;
					return /* @__PURE__ */ S("g", { children: [
						/* @__PURE__ */ x("circle", {
							cx: i,
							cy: a,
							r: o + 1.8,
							className: "mw-perspective-geo-halo"
						}),
						/* @__PURE__ */ x("circle", {
							cx: i,
							cy: a,
							r: o,
							className: "mw-perspective-geo-point"
						}),
						/* @__PURE__ */ x("text", {
							x: i + 2.2,
							y: a - 2.2,
							className: "mw-perspective-svg-label",
							children: e.label
						})
					] }, e.id);
				})
			]
		}), /* @__PURE__ */ x("div", {
			className: "mw-perspective-geo__list",
			children: e.map((e) => /* @__PURE__ */ S("span", { children: [/* @__PURE__ */ x("b", { children: e.label }), function(e) {
				return new Intl.NumberFormat(void 0, {
					notation: "compact",
					maximumFractionDigits: 1
				}).format(e);
			}(e.count)] }, e.id))
		})]
	});
}
function s2({ divergence: e, uncertainty: t, convergence: n = 1 - e, coverage: r, className: i = "" }) {
	let a = 14 + Q(e) * 72, o = 14 + Q(t) * 72;
	return /* @__PURE__ */ S("section", {
		className: `mw-divergence-compass ${i}`.trim(),
		"aria-label": "Divergence and uncertainty compass",
		children: [/* @__PURE__ */ S("svg", {
			viewBox: "0 0 100 100",
			role: "img",
			children: [
				/* @__PURE__ */ S("title", { children: [
					"Divergence ",
					$(e),
					", uncertainty ",
					$(t)
				] }),
				[
					18,
					30,
					42
				].map((e) => /* @__PURE__ */ x("circle", {
					cx: "50",
					cy: "50",
					r: e,
					className: "mw-divergence-ring"
				}, e)),
				/* @__PURE__ */ x("line", {
					x1: "8",
					y1: "50",
					x2: "92",
					y2: "50",
					className: "mw-divergence-axis"
				}),
				/* @__PURE__ */ x("line", {
					x1: "50",
					y1: "8",
					x2: "50",
					y2: "92",
					className: "mw-divergence-axis"
				}),
				/* @__PURE__ */ x("circle", {
					cx: a,
					cy: o,
					r: "4.2",
					className: "mw-divergence-point"
				}),
				/* @__PURE__ */ x("text", {
					x: "9",
					y: "47",
					className: "mw-perspective-svg-label",
					children: "CONVERGE"
				}),
				/* @__PURE__ */ x("text", {
					x: "72",
					y: "47",
					className: "mw-perspective-svg-label",
					children: "DIVERGE"
				}),
				/* @__PURE__ */ x("text", {
					x: "52",
					y: "12",
					className: "mw-perspective-svg-label",
					children: "LOW U"
				}),
				/* @__PURE__ */ x("text", {
					x: "52",
					y: "91",
					className: "mw-perspective-svg-label",
					children: "HIGH U"
				})
			]
		}), /* @__PURE__ */ S("div", {
			className: "mw-divergence-compass__metrics",
			children: [
				/* @__PURE__ */ S("span", { children: [/* @__PURE__ */ x("small", { children: "DIVERGENCE" }), /* @__PURE__ */ x("strong", { children: $(e) })] }),
				/* @__PURE__ */ S("span", { children: [/* @__PURE__ */ x("small", { children: "CONVERGENCE" }), /* @__PURE__ */ x("strong", { children: $(n) })] }),
				/* @__PURE__ */ S("span", { children: [/* @__PURE__ */ x("small", { children: "UNCERTAINTY" }), /* @__PURE__ */ x("strong", { children: $(t) })] }),
				r === void 0 ? null : /* @__PURE__ */ S("span", { children: [/* @__PURE__ */ x("small", { children: "COVERAGE" }), /* @__PURE__ */ x("strong", { children: $(r) })] })
			]
		})]
	});
}
function c2({ cells: e, className: t = "" }) {
	let n = [...new Set(e.map((e) => e.actor))], r = [...new Set(e.map((e) => e.framing))], i = new Map(e.map((e) => [`${e.actor}::${e.framing}`, Q(e.value)]));
	return /* @__PURE__ */ S("section", {
		className: `mw-actor-framing-matrix ${t}`.trim(),
		"aria-label": "Actor by framing matrix",
		children: [/* @__PURE__ */ x("div", {
			className: "mw-actor-framing-matrix__scroll",
			children: /* @__PURE__ */ S("div", {
				className: "mw-actor-framing-matrix__grid",
				style: { gridTemplateColumns: `minmax(110px, 1.2fr) repeat(${r.length}, minmax(70px, 1fr))` },
				children: [
					/* @__PURE__ */ x("span", {}),
					r.map((e) => /* @__PURE__ */ x("b", { children: e }, e)),
					n.flatMap((e) => [/* @__PURE__ */ x("strong", { children: e }, `${e}-label`), ...r.map((t) => {
						let n = i.get(`${e}::${t}`) ?? 0;
						return /* @__PURE__ */ x("i", {
							style: { opacity: .12 + n * .88 },
							title: `${e} × ${t}: ${$(n)}`,
							children: /* @__PURE__ */ x("span", { children: n > 0 ? Math.round(n * 100) : "" })
						}, `${e}-${t}`);
					})])
				]
			})
		}), /* @__PURE__ */ x("p", { children: "Cell intensity represents observed presence or salience. It does not represent support." })]
	});
}
function l2({ signals: e, className: t = "" }) {
	let n = e.map((t, n) => {
		let r = e.length <= 1 ? 50 : 7 + n / (e.length - 1) * 86, i = 84 - Q(t.confidence) * 62;
		return {
			...t,
			x: r,
			y: i
		};
	});
	return /* @__PURE__ */ S("section", {
		className: `mw-zigzag-timeline ${t}`.trim(),
		"aria-label": "Zigzag signal timeline",
		children: [/* @__PURE__ */ S("svg", {
			viewBox: "0 0 100 100",
			role: "img",
			children: [
				/* @__PURE__ */ x("title", { children: "Signal timeline across the perspective field" }),
				/* @__PURE__ */ x("line", {
					x1: "6",
					y1: "86",
					x2: "94",
					y2: "86",
					className: "mw-zigzag-axis"
				}),
				n.length > 1 ? /* @__PURE__ */ x("polyline", {
					points: n.map((e) => `${e.x},${e.y}`).join(" "),
					className: "mw-zigzag-line"
				}) : null,
				n.map((e) => /* @__PURE__ */ S("g", { children: [/* @__PURE__ */ x("circle", {
					cx: e.x,
					cy: e.y,
					r: "2.5",
					className: "mw-zigzag-point"
				}), /* @__PURE__ */ x("text", {
					x: e.x,
					y: e.y - 5,
					textAnchor: "middle",
					className: "mw-perspective-svg-label",
					children: e.type
				})] }, e.id))
			]
		}), /* @__PURE__ */ x("ol", {
			className: "mw-zigzag-timeline__list",
			children: e.map((e) => /* @__PURE__ */ S("li", { children: [
				/* @__PURE__ */ x("b", { children: e.type }),
				/* @__PURE__ */ x("strong", { children: $(e.confidence) }),
				/* @__PURE__ */ x("span", { children: e.label }),
				e.detail ? /* @__PURE__ */ x("small", { children: e.detail }) : null
			] }, e.id))
		})]
	});
}
function u2({ snapshots: e, changes: t = [], className: n = "" }) {
	let r = [...e].sort((e, t) => Date.parse(e.timestamp) - Date.parse(t.timestamp)), i = (e) => r.map((t, n) => `${r.length <= 1 ? 50 : 8 + n / (r.length - 1) * 84},${86 - Q(t[e]) * 68}`).join(" ");
	return /* @__PURE__ */ S("section", {
		className: `mw-perspective-history ${n}`.trim(),
		"aria-label": "Perspective temporal history",
		children: [/* @__PURE__ */ S("div", {
			className: "mw-perspective-history__chart",
			children: [/* @__PURE__ */ S("svg", {
				viewBox: "0 0 100 100",
				role: "img",
				children: [
					/* @__PURE__ */ x("title", { children: r.length > 1 ? "Comparable perspective snapshots over time" : "Perspective baseline snapshot; trend not yet established" }),
					/* @__PURE__ */ x("line", {
						x1: "7",
						y1: "86",
						x2: "93",
						y2: "86",
						className: "mw-zigzag-axis"
					}),
					/* @__PURE__ */ x("line", {
						x1: "7",
						y1: "18",
						x2: "7",
						y2: "86",
						className: "mw-zigzag-axis"
					}),
					r.length > 1 ? /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ x("polyline", {
						points: i("divergence"),
						className: "mw-perspective-history__divergence"
					}), /* @__PURE__ */ x("polyline", {
						points: i("uncertainty"),
						className: "mw-perspective-history__uncertainty"
					})] }) : null,
					r.map((e, t) => {
						let n = r.length <= 1 ? 50 : 8 + t / (r.length - 1) * 84, i = 86 - Q(e.divergence) * 68, a = 86 - Q(e.uncertainty) * 68;
						return /* @__PURE__ */ S("g", { children: [
							/* @__PURE__ */ x("circle", {
								cx: n,
								cy: i,
								r: "2.2",
								className: "mw-perspective-history__dot-d"
							}),
							/* @__PURE__ */ x("circle", {
								cx: n,
								cy: a,
								r: "1.9",
								className: "mw-perspective-history__dot-u"
							}),
							/* @__PURE__ */ x("text", {
								x: n,
								y: "94",
								textAnchor: "middle",
								className: "mw-perspective-svg-label",
								children: new Date(e.timestamp).toISOString().slice(0, 10)
							})
						] }, e.id);
					})
				]
			}), /* @__PURE__ */ S("div", {
				className: "mw-perspective-history__legend",
				children: [/* @__PURE__ */ S("span", { children: [/* @__PURE__ */ x("i", { className: "mw-perspective-history__legend-d" }), "DIVERGENCE"] }), /* @__PURE__ */ S("span", { children: [/* @__PURE__ */ x("i", { className: "mw-perspective-history__legend-u" }), "UNCERTAINTY"] })]
			})]
		}), /* @__PURE__ */ S("div", {
			className: "mw-perspective-history__ledger",
			children: [
				/* @__PURE__ */ x("strong", { children: r.length > 1 ? "CHANGE LEDGER" : "BASELINE ESTABLISHED" }),
				r.length <= 1 ? /* @__PURE__ */ x("p", { children: "One comparable snapshot exists. JIZZ must not call this a trend until a later snapshot is measured with compatible methodology." }) : null,
				t.length ? /* @__PURE__ */ x("ol", { children: t.map((e) => /* @__PURE__ */ S("li", { children: [
					/* @__PURE__ */ x("b", { children: e.type }),
					e.dimension ? /* @__PURE__ */ x("span", { children: e.dimension }) : null,
					e.confidence === void 0 ? null : /* @__PURE__ */ x("em", { children: $(e.confidence) }),
					/* @__PURE__ */ x("small", { children: e.rationale ?? "Derived temporal change." })
				] }, e.id)) }) : /* @__PURE__ */ x("p", { children: "No CHANGE record has passed the temporal comparison gate yet." })
			]
		})]
	});
}
function d2({ reactions: e, className: t = "" }) {
	let n = Math.max(1, ...e.map((e) => e.count));
	return /* @__PURE__ */ x("section", {
		className: `mw-reaction-spectrum ${t}`.trim(),
		"aria-label": "Reaction spectrum",
		children: e.map((e) => /* @__PURE__ */ S("article", { children: [
			/* @__PURE__ */ x("i", { style: {
				width: `${28 + e.count / n * 54}px`,
				height: `${28 + e.count / n * 54}px`
			} }),
			/* @__PURE__ */ x("strong", { children: e.type }),
			/* @__PURE__ */ x("span", { children: e.count })
		] }, e.type))
	});
}
function e4({ coverage: e, className: t = "" }) {
	let n = [
		e.source,
		e.actor,
		e.geography,
		e.language,
		e.framing,
		e.position
	].map(Q), r = [
		"SOURCE",
		"ACTOR",
		"GEO",
		"LANG",
		"FRAME",
		"POSITION"
	], i = (e, t, n = 39) => {
		let r = Math.PI * 2 * t / 6 - Math.PI / 2;
		return [50 + Math.cos(r) * n * e, 50 + Math.sin(r) * n * e];
	}, a = n.map((e, t) => i(e, t)).map(([e, t]) => `${e},${t}`).join(" ");
	return /* @__PURE__ */ S("section", {
		className: `mw-coverage-radar ${t}`.trim(),
		"aria-label": "Perspective coverage radar",
		children: [/* @__PURE__ */ S("svg", {
			viewBox: "0 0 100 100",
			role: "img",
			children: [
				/* @__PURE__ */ x("title", { children: "Coverage across source, actor, geography, language, framing and position dimensions" }),
				[
					.25,
					.5,
					.75,
					1
				].map((e) => /* @__PURE__ */ x("polygon", {
					points: r.map((t, n) => i(1, n, 39 * e)).map(([e, t]) => `${e},${t}`).join(" "),
					className: "mw-coverage-radar__ring"
				}, e)),
				r.map((e, t) => {
					let [n, r] = i(1.13, t);
					return /* @__PURE__ */ x("text", {
						x: n,
						y: r,
						textAnchor: "middle",
						className: "mw-perspective-svg-label",
						children: e
					}, e);
				}),
				/* @__PURE__ */ x("polygon", {
					points: a,
					className: "mw-coverage-radar__value"
				})
			]
		}), /* @__PURE__ */ x("p", { children: "Coverage quality is not evidence strength." })]
	});
}
function t4({ stages: e, className: t = "" }) {
	return /* @__PURE__ */ S("section", {
		className: `mw-perspective-provenance ${t}`.trim(),
		"aria-label": "Perspective provenance flow",
		children: [/* @__PURE__ */ x("ol", { children: e.map((t, n) => /* @__PURE__ */ S("li", {
			"data-state": t.state ?? "pending",
			children: [
				t.href ? /* @__PURE__ */ x("a", {
					href: t.href,
					target: "_blank",
					rel: "noreferrer",
					children: t.label
				}) : /* @__PURE__ */ x("strong", { children: t.label }),
				t.count === void 0 ? null : /* @__PURE__ */ x("span", { children: t.count }),
				n < e.length - 1 ? /* @__PURE__ */ x("i", {
					"aria-hidden": "true",
					children: "→"
				}) : null
			]
		}, t.id)) }), /* @__PURE__ */ x("p", { children: "Issue first · source second · canon last." })]
	});
}
function n4({ phenomenon: e, perspectives: t, geography: n, divergence: r, convergence: i, uncertainty: a, coverage: o, framingCells: s, signals: c, reactions: l, snapshots: u = [], changes: d = [], provenance: f, className: p = "" }) {
	return /* @__PURE__ */ S("section", {
		className: `mw-perspective-board ${p}`.trim(),
		"aria-label": "Perspective intelligence visual board",
		children: [
			/* @__PURE__ */ x("div", {
				className: "mw-perspective-board__wide",
				children: /* @__PURE__ */ x(i2, {
					phenomenon: e,
					perspectives: t
				})
			}),
			/* @__PURE__ */ x(o2, { points: n }),
			/* @__PURE__ */ x(s2, {
				divergence: r,
				convergence: i,
				uncertainty: a,
				coverage: (o.source + o.actor + o.geography + o.language + o.framing + o.position) / 6
			}),
			/* @__PURE__ */ x("div", {
				className: "mw-perspective-board__wide",
				children: /* @__PURE__ */ x(c2, { cells: s })
			}),
			/* @__PURE__ */ x("div", {
				className: "mw-perspective-board__wide",
				children: /* @__PURE__ */ x(l2, { signals: c })
			}),
			/* @__PURE__ */ x("div", {
				className: "mw-perspective-board__wide",
				children: /* @__PURE__ */ x(u2, {
					snapshots: u,
					changes: d
				})
			}),
			/* @__PURE__ */ x(d2, { reactions: l }),
			/* @__PURE__ */ x(e4, { coverage: o }),
			/* @__PURE__ */ x("div", {
				className: "mw-perspective-board__wide",
				children: /* @__PURE__ */ x(t4, { stages: f })
			})
		]
	});
}
// src/components/web-stats.tsx
var r4 = "https://api-worker.bjo163.workers.dev";
function i4({ domain: e = "moonwitness.biz.id", apiHost: n = r4, autoTrack: r = !0, className: i, variant: a = "detailed" }) {
	let [o, s] = T(null), [c, l] = T(!0), [u, d] = T(null);
	C(() => {
		if (r && typeof window < "u") try {
			let t = {
				path: window.location.pathname || "/",
				referrer: document.referrer || "direct",
				screen_resolution: `${window.screen.width}x${window.screen.height}`
			};
			navigator.sendBeacon ? navigator.sendBeacon(`${n}/public/web/track/${e}`, JSON.stringify(t)) : fetch(`${n}/public/web/track/${e}`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(t)
			}).catch(() => {});
		} catch {}
	}, [
		e,
		n,
		r
	]), C(() => {
		let t = !0;
		async function r() {
			try {
				l(!0);
				let r = await fetch(`${n}/public/web/stats/${e}`);
				if (!r.ok) throw Error(`HTTP ${r.status}`);
				let i = await r.json();
				t && (s(i), d(null));
			} catch (e) {
				let n = e instanceof Error ? e.message : "Failed to load telemetry";
				t && d(n);
			} finally {
				t && l(!1);
			}
		}
		r();
		let i = setInterval(r, 3e4);
		return () => {
			t = !1, clearInterval(i);
		};
	}, [e, n]);
	let f = tt(() => Math.max(...o?.charts?.hourly_24h?.map((e) => e.pageviews) || [1], 1), [o]);
	return u ? /* @__PURE__ */ S("div", {
		className: t("p-4 border border-border bg-panel text-xs text-muted-foreground font-mono", i),
		children: [
			"Telemetry offline for ",
			/* @__PURE__ */ x("code", { children: e }),
			": ",
			u
		]
	}) : c && !o ? /* @__PURE__ */ x("div", {
		className: t("p-6 border border-border bg-panel text-center text-xs text-muted-foreground font-mono animate-pulse", i),
		children: "Synchronizing observatory web stats..."
	}) : o ? a === "compact" ? /* @__PURE__ */ S("div", {
		className: t("flex flex-wrap items-center gap-4 border border-border bg-panel px-4 py-2 text-xs font-mono", i),
		children: [
			/* @__PURE__ */ S("span", {
				className: "inline-flex items-center gap-2 text-success",
				children: [/* @__PURE__ */ x("span", { className: "h-2 w-2 rounded-full bg-success animate-ping" }), "OPERATIONAL"]
			}),
			/* @__PURE__ */ S("span", {
				className: "text-muted-foreground",
				children: ["VISITORS 24H: ", /* @__PURE__ */ x("b", { children: o.traffic_overview.unique_visitors_24h })]
			}),
			/* @__PURE__ */ S("span", {
				className: "text-muted-foreground",
				children: ["PAGEVIEWS: ", /* @__PURE__ */ x("b", { children: o.traffic_overview.pageviews_24h })]
			}),
			/* @__PURE__ */ S("span", {
				className: "text-muted-foreground",
				children: ["ACTIVE NOW: ", /* @__PURE__ */ x("b", {
					className: "text-success",
					children: o.traffic_overview.realtime_active_visitors_5m
				})]
			}),
			/* @__PURE__ */ S("span", {
				className: "ml-auto text-[10px] text-muted-foreground",
				children: [
					"EDGE: ",
					o.live_probe.edge_datacenter,
					" · ",
					o.live_probe.response_time_ms,
					"ms"
				]
			})
		]
	}) : /* @__PURE__ */ S("div", {
		className: t("border border-border bg-panel p-6 font-mono text-foreground", i),
		children: [
			/* @__PURE__ */ S("div", {
				className: "flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4",
				children: [/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("span", {
					className: "text-[10px] tracking-widest text-muted-foreground uppercase",
					children: "04 / WEB OBSERVATORY TELEMETRY"
				}), /* @__PURE__ */ S("h3", {
					className: "text-lg font-bold tracking-tight text-foreground mt-1",
					children: ["Live Web Analytics · ", e]
				})] }), /* @__PURE__ */ S("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ S("span", {
						className: "inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-0.5 text-[10px] text-muted-foreground",
						children: [
							/* @__PURE__ */ x("span", { className: "h-1.5 w-1.5 rounded-full bg-success" }),
							"EDGE: ",
							o.live_probe.edge_datacenter,
							" · ",
							o.live_probe.response_time_ms,
							"ms"
						]
					}), /* @__PURE__ */ x("span", {
						className: "text-[10px] text-muted-foreground uppercase",
						children: "LAST 24H"
					})]
				})]
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ S("div", {
						className: "border border-border bg-card p-4",
						children: [
							/* @__PURE__ */ x("span", {
								className: "text-[10px] text-muted-foreground uppercase",
								children: "UNIQUE VISITORS"
							}),
							/* @__PURE__ */ x("div", {
								className: "mt-1 text-2xl font-bold",
								children: o.traffic_overview.unique_visitors_24h
							}),
							/* @__PURE__ */ S("span", {
								className: "text-[10px] text-muted-foreground",
								children: [
									o.traffic_overview.visitor_types?.new_visitors || 0,
									" new · ",
									o.traffic_overview.visitor_types?.returning_visitors || 0,
									" ret"
								]
							})
						]
					}),
					/* @__PURE__ */ S("div", {
						className: "border border-border bg-card p-4",
						children: [
							/* @__PURE__ */ x("span", {
								className: "text-[10px] text-muted-foreground uppercase",
								children: "TOTAL PAGEVIEWS"
							}),
							/* @__PURE__ */ x("div", {
								className: "mt-1 text-2xl font-bold",
								children: o.traffic_overview.pageviews_24h
							}),
							/* @__PURE__ */ S("span", {
								className: "text-[10px] text-muted-foreground",
								children: [o.traffic_overview.avg_pages_per_session, " pages / visit"]
							})
						]
					}),
					/* @__PURE__ */ S("div", {
						className: "border border-success/40 bg-success/5 p-4",
						children: [
							/* @__PURE__ */ x("span", {
								className: "text-[10px] text-success uppercase",
								children: "ACTIVE NOW (5M)"
							}),
							/* @__PURE__ */ x("div", {
								className: "mt-1 text-2xl font-bold text-success",
								children: o.traffic_overview.realtime_active_visitors_5m
							}),
							/* @__PURE__ */ x("span", {
								className: "text-[10px] text-muted-foreground",
								children: "Live presence"
							})
						]
					}),
					/* @__PURE__ */ S("div", {
						className: "border border-border bg-card p-4",
						children: [
							/* @__PURE__ */ x("span", {
								className: "text-[10px] text-muted-foreground uppercase",
								children: "PROTOCOL & SSL"
							}),
							/* @__PURE__ */ x("div", {
								className: "mt-1 text-sm font-semibold truncate",
								children: o.live_probe.protocol || "HTTP/2 - HTTPS"
							}),
							/* @__PURE__ */ S("span", {
								className: "text-[10px] text-muted-foreground",
								children: [
									"HTTP ",
									o.live_probe.http_status,
									" OK"
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-6 border border-border bg-card p-4",
				children: [/* @__PURE__ */ S("div", {
					className: "flex items-center justify-between text-[10px] text-muted-foreground mb-4",
					children: [/* @__PURE__ */ x("span", { children: "24-HOUR TRAFFIC TIME-SERIES" }), /* @__PURE__ */ x("span", { children: "● Pageviews / hour" })]
				}), /* @__PURE__ */ x("div", {
					className: "flex h-24 items-end gap-1.5 border-b border-border/60 pb-2",
					children: o.charts?.hourly_24h?.map((e, n) => {
						let r = Math.max(Math.round(e.pageviews / f * 100), e.pageviews > 0 ? 16 : 4);
						return /* @__PURE__ */ S("div", {
							className: "group relative flex-1 h-full flex flex-col justify-end items-center",
							children: [/* @__PURE__ */ x("div", {
								className: t("w-full rounded-t transition-all", e.pageviews > 0 ? "bg-primary shadow-[0_0_8px_rgba(56,139,253,0.5)]" : "bg-border/60"),
								style: { height: `${r}%` }
							}), n % 4 == 0 && /* @__PURE__ */ x("span", {
								className: "absolute -bottom-5 text-[9px] text-muted-foreground whitespace-nowrap",
								children: e.hour
							})]
						}, n);
					})
				})]
			}),
			/* @__PURE__ */ S("div", {
				className: "mt-8 grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ S("div", {
					className: "border border-border bg-card p-4",
					children: [/* @__PURE__ */ x("h4", {
						className: "text-[10px] font-bold text-muted-foreground uppercase mb-3",
						children: "TOP ACCESSED PATHS"
					}), /* @__PURE__ */ x("div", {
						className: "space-y-2 text-xs",
						children: o.top_pages && o.top_pages.length > 0 ? o.top_pages.slice(0, 5).map((e) => /* @__PURE__ */ S("div", {
							className: "flex justify-between items-center",
							children: [/* @__PURE__ */ x("code", {
								className: "rounded bg-panel px-1.5 py-0.5 text-primary text-[11px]",
								children: e.path
							}), /* @__PURE__ */ S("span", {
								className: "text-muted-foreground",
								children: [
									e.views,
									" views (",
									e.percentage,
									"%)"
								]
							})]
						}, e.path)) : /* @__PURE__ */ x("span", {
							className: "text-muted-foreground text-[11px]",
							children: "No path logs yet"
						})
					})]
				}), /* @__PURE__ */ S("div", {
					className: "border border-border bg-card p-4",
					children: [/* @__PURE__ */ x("h4", {
						className: "text-[10px] font-bold text-muted-foreground uppercase mb-3",
						children: "CLIENT ENVIRONMENT"
					}), /* @__PURE__ */ S("div", {
						className: "flex flex-wrap gap-2",
						children: [o.client_environment?.devices?.map((e) => /* @__PURE__ */ S("span", {
							className: "rounded border border-border bg-panel px-2 py-0.5 text-[11px] text-muted-foreground",
							children: [
								e.device,
								": ",
								e.percentage,
								"%"
							]
						}, e.device)), o.client_environment?.operating_systems?.map((e) => /* @__PURE__ */ S("span", {
							className: "rounded border border-border bg-panel px-2 py-0.5 text-[11px] text-muted-foreground",
							children: [
								e.os,
								": ",
								e.percentage,
								"%"
							]
						}, e.os))]
					})]
				})]
			})
		]
	}) : null;
}
// src/components/observatory-footer.tsx
function a4({ domain: e = "moonwitness.biz.id", apiHost: n, showStats: r = !0, statsVariant: i = "detailed", statsProps: a, customStats: o, tagline: s = "MoonWitness watches. Rocksoul follows. The record connects. The law draws the line. The trail stays inspectable.", legalNote: c = "TRUTH LEAVES A TRACE.", className: l }) {
	return /* @__PURE__ */ S("footer", {
		id: "about",
		className: t("border-t border-border bg-background pt-10 font-mono text-foreground", l),
		children: [r ? /* @__PURE__ */ x("div", {
			className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-12",
			children: o || /* @__PURE__ */ x(i4, {
				domain: e,
				apiHost: n,
				variant: i,
				...a
			})
		}) : null, /* @__PURE__ */ x("div", {
			className: "border-t border-border/60 bg-panel/40 py-10",
			children: /* @__PURE__ */ S("div", {
				className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
				children: [/* @__PURE__ */ S("div", {
					className: "flex flex-col gap-6 md:flex-row md:items-center md:justify-between",
					children: [/* @__PURE__ */ S("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ x(ia, { className: "h-8 w-8 text-foreground" }), /* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("strong", {
							className: "block text-sm font-black tracking-wider text-foreground",
							children: "MOONWITNESS"
						}), /* @__PURE__ */ x("span", {
							className: "text-[10px] tracking-widest text-muted-foreground uppercase",
							children: "INDEPENDENT OBSERVATORY"
						})] })]
					}), /* @__PURE__ */ x("p", {
						className: "max-w-xl text-xs leading-relaxed text-muted-foreground",
						children: s
					})]
				}), /* @__PURE__ */ S("div", {
					className: "mt-8 flex flex-col gap-2 border-t border-border/40 pt-6 text-[10px] text-muted-foreground md:flex-row md:justify-between",
					children: [/* @__PURE__ */ S("span", { children: ["ROCKSOUL / PUBLIC WEB · ", e] }), /* @__PURE__ */ x("span", { children: c })]
				})]
			})
		})]
	});
}
export { sg as AIWorkspaceScreen, nf as AWSBoundary, t1 as AWSLegalScreen, sm as AWSLegalSummaryPattern, e0 as AWSScreen, c2 as ActorFramingMatrix, uu as AppTopbar, uo as ApplicationActionsProvider, du as ApplicationShell, e_ as ApplicationStatesScreen, dc as AssetExplorer, si as AttachmentList, G as AuditEventRow, ih as AuthFormPattern, t0 as AuthScreen, dg as AuthorizationScreen, au as AutoMenu, z as Avatar, iu as BackendStatus, oa as BrandIcon, ru as Breadcrumbs, R as Button, ag as CalendarScreen, ef as CaseCard, af as CaseHeader, rf as CaseTimeline, th as CaseTimelinePattern, og as ChatScreen, sc as CinematicWebHero, rd as Citation, lu as CommandPalette, t_ as CommandPaletteReferenceScreen, eh as CommunityCaseThreadPattern, dd as CommunityComposer, n1 as CommunityScreen, ds as CommunitySourceLocatorLink, oy as ConfidenceMeter, ni as ContentState, om as CorrelationGraphPattern, of as CorrelationScore, r1 as CorrelationScreen, e4 as CoverageRadar, ng as DashboardScreen, dr as DataTable, a1 as DesignSystemScreen, ti as DetailPanel, ad as DiscussionItem, s2 as DivergenceCompass, sf as DomainRecordSummary, Z as DomainScreen, ev as DossierHeader, il as Drawer, rh as EmptyLoadingErrorPattern, ri as EmptyState, ii as ErrorState, l1 as EventScreen, sv as EventTopologyGraph, nd as EvidenceCard, df as EvidenceGraph, am as EvidenceGridPattern, nv as EvidenceMatrix, ei as FilterBar, li as FormFooter, ci as FormSection, rp as FourRecordSummary, tf as GraphEdge, ep as GraphNode, cv as HistoricityBand, tl as Input, ig as KanbanScreen, r0 as LandingHeroScreen, c0 as LandingScreen, e1 as LegalApplicabilityMatrix, ap as LegalStatus, ai as LoadingState, te as MOONWITNESS_ACCEPTED_REPOSITORY_BASE, ns as MOONWITNESS_CINEMATIC_WEB_HERO_BASE, g as MOONWITNESS_STABLE_REPOSITORY_BASE, l0 as MW0042Overview, ed as MWHeader, i0 as ManifestoScreen, s0 as MethodScreen, K as MetricTile, dm as ModerationQueue, ie as MoonWitnessAssetImage, _ as MoonWitnessAssetProvider, aa as MoonWitnessBrand, us as MoonWitnessCommunityParticipationAsset, ia as MoonWitnessMark, u as MoonWitnessPersonMark, ne as MoonWitnessPersonaAvatar, ae as MoonWitnessRegistryAssetImage, f as MoonWitnessResilientImage, ic as MoonWitnessRuntimeMotion, ee as MoonWitnessStatusAsset, I as NavigationLink, os as NavigationProvider, sd as NotificationItem, ou as NotificationsPanel, n_ as NotificationsReferenceScreen, a4 as ObservatoryFooter, rv as ObservatorySectionNav, n2 as PERSPECTIVE_VISUAL_GUARDRAILS, im as Pagination, dv as ParallelTextLanes, u1 as PersonScreen, i2 as PerspectiveConstellation, o2 as PerspectiveGeographyField, n4 as PerspectiveIntelligenceBoard, rm as PlatformAdminVisual, tm as PlatformBackendBoundary, dp as PlatformRoleMatrix, d0 as PlatformScreen, nm as PlatformServiceRegistry, ld as PlatformSidebar, ug as ProfileSettingsScreen, t4 as ProvenanceFlow, iv as ProvenanceRail, lm as PublicCasePattern, sy as QualifiedReferenceView, d1 as RGBLScreen, h as ROCKSOUL_ASSETS_REGISTRY, c as ROCKSOUL_ASSETS_SYNC, ts as ROCKSOUL_CINEMATIC_WEB_HERO_SYNC, ao as ROCKSOUL_ECOSYSTEM_OWNER, ro as ROCKSOUL_GITHUB_RAW_ORIGIN, no as ROCKSOUL_GITHUB_WEB_ORIGIN, d2 as ReactionSpectrum, uy as RecordFieldGrid, cm as RelatedCases, o0 as RepositoriesOverviewScreen, U as RepositoryCard, cd as RepositoryHealthRow, um as RepositoryMonitor, t2 as ResearchDomainOwnershipMap, lg as ResourcesScreen, sa as RockSoulLogo, a0 as RocksoulCharacterScreen, ud as SearchFilters, nh as SearchFiltersPattern, ur as SearchInput, el as Select, W as SourceBlock, ey as SourceRightsSummary, q as StatePanel, L as StatusBadge, c1 as StoryScreen, od as SubmissionCard, u2 as TemporalPerspectiveHistory, nl as Textarea, uv as TextualHierarchyTrace, ty as TextualRelationTrace, B as ThemeToggle, oi as Timeline, id as TimelineEntry, e as UI, su as UserMenu, i4 as WebStats, lh as WorkflowStrip, l2 as ZigzagTimeline, tg as applicationNotifications, V as applicationResources, sl as applyTheme, M as canonicalDomainOwners, da as canonicalOwnerFor, rs as cinematicWebHeroAssets, is as cinematicWebHeroContract, Q as clampPerspectiveMetric, ls as communityParticipationAssetIds, H as defaultApplicationPermissions, l as hasMoonWitnessRegistryAsset, eo as isResearchDomain, a_ as legalApplicabilityAxes, l_ as legalApplicabilityAxis, r_ as legalIntelligenceContract, c_ as legalResultDefinition, i_ as legalResultVocabulary, o_ as legalReviewPipeline, s_ as legalVisualGuardrails, oe as moonWitnessAssetConsumption, le as moonWitnessAssetPackIndexPath, s as moonWitnessAssetPackVersion, r as moonWitnessAssetPacks, ce as moonWitnessAssetRelativePath, se as moonWitnessAssets, ra as moonWitnessBrandAssets, a as moonWitnessBrandContract, ue as moonWitnessRegistryAssetPath, ec as moonWitnessRuntimeMotionIds, na as moonWitnessTokens, J as mw0042, to as parseQualifiedReference, cp as platformAdminCommandActions, P as platformAdminContract, lp as platformAdminPermissions, sp as platformAdminResources, es as platformAdminVisuals, oh as productionScreenAssetMap, ua as researchDomainVisualContract, co as resolveCommunitySourceLocator, p as resolveMoonWitnessAssetUrl, d as resolveMoonWitnessRegistryAssetUrl, nc as resolveMoonWitnessRuntimeMotion, so as resolvePinnedRocksoulAssetSourceUrl, oo as resolveRocksoulRepositoryUrl, ol as resolveTheme, tu as resourceDescriptors, io as rocksoulEcosystemRepositories, ah as semanticPrimitiveByNodeKind, sh as semanticPrimitiveUrl, ay as semanticStatusVariant, ry as semanticStatusVariants, cs as statusBadgeVariants, iy as statusVisualContract, N as useApplicationActions, m as useMoonWitnessAssetBaseUrl, re as useMoonWitnessSfx, rc as usePrefersReducedMotion, i as v2NavigationItems, o as v2ResourceDescriptors, y as v2ScreenContract, n as v2ShellContract, v as v2SystemStateContract };

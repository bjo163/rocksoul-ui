# Component usage

Architecture, ownership levels, naming, dependency boundaries, and the required review checklist live in [UI architecture](./UI-ARCHITECTURE.md) and [UI architecture rules](./UI-ARCHITECTURE-RULES.md).

The complete implementation checklist is in [UI implementation TODO](./UI-IMPLEMENTATION-TODO.md).

Consuming applications (`rocksoul-legend`, `rocksoul-superhero`, `rocksoul-jizz/apps/web`, `rocksoul-mftl/apps/web`) should import generic controls from `@rocksoul/ui/components/ui/<name>`, molecules from `@rocksoul/ui/components/molecules`, organisms from `@rocksoul/ui/components/organisms`, templates from `@rocksoul/ui/components/templates`, and domain components / asset providers from `@rocksoul/ui`. Do not copy component source into consuming apps.

## Ready to use

| Need | Components |
| --- | --- |
| Forms | Field, FieldLabel, FieldDescription, FieldError, Input, Textarea, Checkbox, RadioGroup, Switch, Select, NativeSelect |
| Actions | Button, ButtonGroup, DropdownMenu, ContextMenu |
| Layout | Card, Separator, ScrollArea, Resizable, Accordion, Collapsible |
| Templates | AuthLayout, ListPage, DetailPage, DashboardPage, SplitViewPage |
| Navigation | Tabs, Breadcrumb, Pagination, NavigationMenu, Sidebar, Command |
| Overlays | Dialog, AlertDialog, Sheet, Drawer, Popover, Tooltip, HoverCard |
| Feedback | Alert, Badge, Progress, Spinner, Skeleton, Empty, Toaster |
| Data and media | Table, Calendar, Chart, Carousel, Avatar, Asset, RegistryAsset |
| Domain UI | StatusBadge, LegalStatus, SourceBlock, ResearchDomainOwnershipMap, ApplicationShell |

All primitive modules have built exports and TypeScript declarations. Keyboard/focus tests cover key controls; they are not exhaustive browser certification of every component. `npm run test:browser` covers Storybook/playground accessibility and theme switching across desktop and mobile viewports.

`SplitViewPage` provides a responsive primary/secondary page frame. Pass the main surface as `primary` and supporting context or actions as `secondary`.

```tsx
import { SplitViewPage } from "@rocksoul/ui/components/templates"

<SplitViewPage title="Case review" primary={<CaseDetail />} secondary={<EvidencePanel />} />
```

DatePicker remains a composition recipe (Calendar + Popover). `DataTable` is the reusable organism for client-side data views; its filtering, pagination, selection, expansion, density and column controls are controlled or uncontrolled through its public props. Server query state remains in the consumer.

Use `Asset` when a feature owns an explicit file from a local pack. Use `RegistryAsset` for canonical SVG/PNG entries from the version-pinned registry, including `semantic-primitives`, `evidence-integrity`, `authorization-security`, `data-grid`, `form-controls`, and the other 39 asset packs. Decorative assets use `alt=""`; meaningful images need a concise description.

## Ownership and compatibility

The historical primitive adapters have been removed. Domain patterns live under `src/components/patterns`; all supported consumers and stories use canonical primitives. `components/compat` is a deletion-complete path and must not be recreated.

## API stability

Modules under `components/ui`, `components/molecules`, `components/organisms`, and `components/templates` are the supported public API. Product-specific patterns and candidate asset aliases are migration surfaces; new code should use the canonical primitive or registry API directly. A component is promoted to stable only after it has a public usage entry, an accessibility contract test, and a consumer audit entry.

Historical `components/compat/*` adapters have been removed. Root re-exports of overlapping primitive names (`Button`, `Badge`, `Input`, `Textarea`, `Select`, `Checkbox`, `Switch`, `Tabs`, `Dialog`, `Drawer`, `Tooltip`, `Avatar`, `Skeleton`, `Pagination`) remain classified solely for backwards compatibility with existing `@rocksoul/ui` root imports until consumers migrate to explicit subpath imports.

Use ordinary names such as Button, Input, Field, Sheet and StatusBadge. Keep domain terms only where they carry domain meaning. Do not introduce a second prefixed component family or synonyms for existing primitives.

## Checks

From `rocksoul-ui`:

- `npm run audit:consumer` checks internal module uniqueness, classified root/primitive overlaps, primitive dependency boundaries, and scans sibling workspace consumers (`rocksoul-legend`, `rocksoul-superhero`, `rocksoul-jizz/apps/web`, `rocksoul-mftl/apps/web`) when present. Pass `-- --strict-consumers` to fail on consumer migration warnings.
- `npm run audit:adapters` verifies `src/components/compat` stays deleted, no internal legacy adapter imports exist, and reports any remaining raw HTML controls in sibling workspace consumers.
- `npm run validate:contract` validates `ROCKSOUL-REPO.json` against `../todo/rocksoul-ui.json`.
- `npm run ci` runs the full repository audit, unit test, build, package, consumer, adapter, release, playground, and Storybook gate.

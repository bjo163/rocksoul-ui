# Contributing to `@rocksoul/ui`

Thank you for contributing to `@rocksoul/ui`, the code-first UI system for the MoonWitness × Rocksoul ecosystem.

## Governance & Source of Truth

- **Execution SOT**: GitHub Issue #86 (`UI-SOT-001`) tracks active roadmap items, release gates, and contract status.
- **Design source**: Visual truth comes from `bjo163/rocksoul-assets`; never hand-edit generated asset outputs.
- **Package manager**: `npm` (`npm@11.6.0`) with `package-lock.json` only. Do not commit `pnpm-lock.yaml` or `yarn.lock`.
- **Tracked delivery**: `dist/` is tracked for Git-dependency consumers and must stay reproducible from source.

## Local Setup

```bash
nvm use # Node 22 (matches .nvmrc and CI)
npm ci
npm run storybook
```

## Before Opening a Pull Request

1. Follow [docs/UI-ARCHITECTURE.md](docs/UI-ARCHITECTURE.md) and [docs/UI-ARCHITECTURE-RULES.md](docs/UI-ARCHITECTURE-RULES.md).
2. Classify new/changed components (`ui`, `molecules`, `organisms`, `templates`) and avoid creating `compat` or synonym wrappers.
3. Add or update Storybook stories and unit/a11y tests for any public component change.
4. Use semantic or component tokens rather than raw literals; review `artifacts/audit/design-values.json` when touching legacy files.
5. Run the canonical verification gate:

```bash
npm run ci
```

For browser and visual checks, run:

```bash
npm run test:browser
npm run test:visual
```

## Pull Request Hygiene

- Use Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`).
- Target `dev`; `main` is promoted automatically after `UI CI` passes.
- Keep `THIRD-PARTY-NOTICES.md` synchronized whenever direct dependencies change.

## Summary

<!-- Briefly describe what changed and why. Link the owning GitHub issue (SOT #86 or child issue). -->

Closes #

## Component Classification

- [ ] Foundation / tokens / CSS
- [ ] Primitive (`src/components/ui`)
- [ ] Molecule (`src/components/molecules`)
- [ ] Organism (`src/components/organisms`)
- [ ] Template (`src/components/templates`)
- [ ] Domain pattern / contract / asset sync
- [ ] Tooling / scripts / CI / docs

## Architecture & Public API Checklist

- [ ] Reuses existing canonical components (no duplicate primitives or `compat/` adapters).
- [ ] Uses semantic or component tokens (no unexplained raw visual literals or arbitrary values).
- [ ] Interactive components support keyboard navigation, visible focus, disabled state, and accessible names.
- [ ] Data components cover loading, empty, error, and populated states.
- [ ] Breaking public API changes include a migration note and consumer update plan.
- [ ] `THIRD-PARTY-NOTICES.md` updated if direct dependencies changed.
- [ ] `dist/` rebuilt cleanly when source changes affect library output.

## Verification

- [ ] `npm run ci`
- [ ] `npm run test:browser` (if interactive/a11y/layout changed)
- [ ] `npm run test:visual` (if rendered output changed)

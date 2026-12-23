# Security Policy

## Supported Versions

Only the latest release on `main` (and active development on `dev`) receives security fixes and dependency updates.

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for suspected security vulnerabilities.

Instead, report privately to the repository maintainer (`@bjo163`) via GitHub Security Advisories on `bjo163/rocksoul-ui` (**Security → Advisories → Report a vulnerability**).

Include:

- A concise description of the issue and affected component/script/dependency.
- Reproduction steps or a minimal proof of concept.
- Potential impact on consuming applications.

## Supply-Chain Controls

- Exact dependency lockfile (`package-lock.json`, lockfile v3) verified by `npm run audit:dependencies`.
- Direct dependency license inventory verified against `THIRD-PARTY-NOTICES.md`.
- Weekly Dependabot updates and GitHub Actions pinned by commit SHA.
- High/critical vulnerability checks run via `npm audit --audit-level=high`.

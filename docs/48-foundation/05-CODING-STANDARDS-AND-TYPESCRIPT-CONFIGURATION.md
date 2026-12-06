# 05 — Coding Standards and TypeScript Configuration

**Work Package:** `ST06-PH14-WP01`

---

## 1. TypeScript Configuration ([tsconfig.json](../../tsconfig.json))

- `"strict": true`
- `"noUncheckedIndexedAccess": true`
- `"allowJs": false`
- `"noEmit": true`
- `"moduleResolution": "bundler"`
- Path alias: `"@/*": ["./src/*"]`

---

## 2. Code Quality & Formatting Tooling

- **ESLint (`eslint.config.mjs`):** Uses `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`, ignoring `.next/**`, `out/**`, `build/**`, `next-env.d.ts`, `playwright-report/**`, `test-results/**`, and `android-app/**`.
- **Prettier (`.prettierignore`):** Added in Prompt 57 (`prettier 3.10.2`) with `pnpm format` and `pnpm format:check` covering `src/`, `tests/`, and root config files while excluding build artifacts, `docs/`, `ml/`, `android-app/`, and `*.md`.

---

## 3. Coding Conventions

- Avoid `any` and unsafe casts; validate external inputs at boundaries with Zod.
- Keep server secrets and database calls inside `src/server/` and `src/db/`.
- Keep functions small, single-purpose, and cleanly typed across API boundaries.

# Dependency and Supply Chain Review — SAJAG

## 1. Vulnerability Audit (Observed)
- **Command:** `pnpm audit --audit-level=high --prod` (run 2026-12-07 against `main` @ `704dc92`).
- **Result:** **`No known vulnerabilities found`** (`0` High / Critical production vulnerabilities).

## 2. Supply Chain & Build Integrity Controls
- **Deterministic Lockfile:** `pnpm-lock.yaml` committed; `vercel.json` enforces `pnpm install --frozen-lockfile`.
- **Automated CI Gate:** `.github/workflows/ci.yml` executes `pnpm audit --audit-level=high --prod` on every CI run.
- **Strict Type & Lint Hygiene:** `tsc --noEmit` (`0` errors) and `eslint .` (`0` errors, `0` warnings) verified across all source and test files.
- **Client/Server Boundary:** `import "server-only"` guards prevent accidental bundling of server/DB/auth dependencies into browser chunks.

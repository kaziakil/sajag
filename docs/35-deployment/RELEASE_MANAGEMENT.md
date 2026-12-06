# Release Management

## 1. Branch & Versioning Strategy
- `main`: Protected release-ready branch; feature/fix/hotfix branches merge via PR after passing CI gates.
- Semantic versioning for Web (`package.json`), Android (`app.config.ts` `version` + monotonic `versionCode`), API (`/api/v1/*`), and detection/fusion policies (`rules-1.0.0`, `fusion-1.0.0`, `intel-1.0.0`).

## 2. Release & Hotfix Process
Freeze scope -> review defects & security status -> run full CI & staging validation -> obtain owner approval -> deploy -> verify `/api/v1/health`, `/api/v1/health/ready`, and `/api/v1/status` -> monitor. Hotfixes follow the same PR + CI verification gates without bypassing security checks.

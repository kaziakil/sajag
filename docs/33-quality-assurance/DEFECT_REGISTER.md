# Central Defect Register (Prompt 42)

| ID | Severity | Platform | Description | Root Cause | Status & Fix | Regression Test |
|---|---|---|---|---|---|---|
| **DEF-QA-001** | P2 (Medium) | Cross-platform TS | Root `tsc --noEmit` failed when `tests/unit/system-qa-integration.test.ts` imported `android-app/src/core/` using `@/*` path aliases and bare `import("expo-secure-store")`. | Root `tsconfig.json` mapped `@/*` to `./src/*` instead of `android-app/src/*`. | **Fixed:** Switched shared core modules to relative imports (`../config/env`, etc.) and guarded dynamic `expo-secure-store` import. | `pnpm typecheck` (`0` errors) |
| **DEF-QA-002** | P1 (High) | Android (`bn`) | `containsLikelySecretToken` failed to detect Bengali `পিন` (`1234`) due to ASCII-only regex `\b` word boundary. | JavaScript `\b` does not match Unicode Bengali word boundaries. | **Fixed:** Separated ASCII `\b(otp\|pin\|password)\b` from Bengali `/(পিন\|ওটিপি\|পাসওয়ার্ড)/`. | `android-app/tests/android-app.test.ts` |
| **DEF-QA-003** | P2 (Medium) | E2E Test | Duplicate `const authRes` in `tests/e2e/smoke.spec.ts` during test expansion. | Edit overlap in `smoke.spec.ts`. | **Fixed:** Removed duplicate declaration. | `pnpm exec playwright test` |

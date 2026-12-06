# 03 — Repository and Implementation Audit (`v1.0.0-rc.1`)

| Area | Actual Repo Status | Verification Evidence |
|---|---|---|
| **Web App & Routes (`src/app/`)** | **Fully Implemented** | `next build` (18 static + dynamic routes) + `12/12` Playwright + `axe-core` |
| **Message & URL Analysis (`src/server/analysis/`, `detection/`, `verdict/`, `fusion/`)** | **Fully Implemented** | `111/111` Vitest (`rules-1.0.0`, `fusion-1.0.0`) |
| **Reporting, Intelligence & Admin (`src/server/reporting/`, `intelligence/`, `admin/`)** | **Implemented (In-Memory Fallback)** | RBAC & separation-of-duties tested; live Neon DB pending `DEC-012` |
| **Awareness (`/learn/*`) & User Dashboard (`/dashboard/*`)** | **Fully Implemented (In-Memory Fallback)** | `awareness.test.ts`, `user-dashboard.test.ts` (`401`/`403` IDOR) |
| **Android App (`android-app/`)** | **Implemented (Code)** | `5/5` Android Vitest; `.apk` & real-device QA pending Android SDK/EAS |
| **ML Pipeline (`ml/`, `src/server/ml/`)** | **Prototype (Fail-Safe Disabled)** | `ds-0.1.0-synthetic` (`16` eval); transformer deferred (`DEC-008`) |
| **Partner Sandbox (`src/server/ecosystem/partner-sandbox.ts`)** | **Prototype** | `ecosystem-partner.test.ts`; live partner APIs proposed |
| **Ops Telemetry & Impact (`src/server/operations/`, `impact/`)** | **Implemented** | `operations-observability.test.ts`, `impact-measurement.test.ts` |

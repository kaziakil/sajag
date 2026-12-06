# Feature Flag Strategy

## 1. Environment-Controlled Flags
SAJAG keeps feature gating simple and default-safe via server environment configuration (`src/config/env.ts`) and RBAC/model registry controls:
- **ML Inference:** Disabled/fail-safe by default unless an approved model is active in the registry.
- **Screenshot OCR:** Disabled post-MVP (`SCREENSHOT_OCR_FEASIBILITY.md`).
- **Android Push Notifications:** Non-blocking opt-in (`POST_NOTIFICATIONS`).

No complex third-party feature-flag SaaS is introduced prematurely, avoiding extra cost and privacy exposure.

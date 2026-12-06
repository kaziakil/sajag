# 10 — Validation and Error-Handling Standard

**Work Package:** `ST06-PH14-WP01`

---

## 1. Zod Validation Standard

All external boundaries validate inputs using Zod `^4.6.7`:
- Environment variables: `src/config/env.ts`
- API payloads & forms: `src/lib/validation/api.ts`, `src/lib/validation/forms.ts`, and domain schemas under `src/server/`

---

## 2. Structured Error Handling

- **Error Helper:** `apiError(code, message, status, details?)` in [src/lib/validation/api.ts](../../src/lib/validation/api.ts) + `src/server/errors/app-error.ts`.
- **Standard Categories:** Validation (`400`), Authentication (`401`), Authorization (`403`), Not Found (`404`), Rate Limited (`429`), Dependency / Service Unavailable (`503`), Internal Server Error (`500`).
- **Bangla-First Public UX:** User-facing messages are safe, non-technical, and localized where rendered, while internal error codes remain stable and language-independent.

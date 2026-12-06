# SAJAG (সজাগ) — Frontend State & Data Management

| Field | Value |
| --- | --- |
| **Document ID** | `FE-09` |
| **Files** | `src/lib/api/client.ts`, `src/lib/mock-services/` |

---

## State & Data Architecture

1. **Local Component State:** `useState`/`useRef` inside feature components (`CheckerWorkspace`, `ReportFormContent`, `AdminPrototypePage`).
2. **Shared UI State:** `LocaleProvider` (`bn` ↔ `en`) via React Context + `useSyncExternalStore`.
3. **Typed API Client (`apiRequest<T>`):** Parses `{ ok: true, data }` / `{ ok: false, error }` (`apiErrorSchema`), supports `AbortSignal`, enforces `cache: "no-store"`, and maps errors to `ApiClientError`.
4. **Mock Isolation:** Prototype fixtures live strictly in `src/lib/mock-data/` and `src/lib/mock-services/` for clean Stage 5 replacement.

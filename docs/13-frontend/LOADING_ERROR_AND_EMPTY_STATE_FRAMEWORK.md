# SAJAG (সজাগ) — Loading, Error & Empty State Framework

| Field | Value |
| --- | --- |
| **Document ID** | `FE-11` |
| **Components** | `Skeleton`, `EmptyState`, `ErrorState`, `Alert`, `src/app/not-found.tsx`, `src/app/error.tsx` |

---

## Reusable State Infrastructure

- **Loading (`Skeleton` + `role="status"`):** Calm skeleton placeholders matching card geometry without fake `%` progress bars; supports `AbortController` cancellation.
- **Empty (`EmptyState`):** Centred icon, title, description, and optional reset action.
- **Error (`ErrorState` + `Alert variant="danger"`):** `role="alert"` announcements, plain Bangla/English copy, zero stack traces, and draft-preserving retry controls.

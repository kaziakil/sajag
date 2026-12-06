# 10 — Application State Components

**Work Package:** `ST06-PH15-WP01`

---

## 1. Reusable State Primitives (`src/components/ui/`)

- **Loading:** `Skeleton` (`skeleton.tsx`) and route-level `src/app/loading.tsx`.
- **Empty State:** `EmptyState` (`empty-state.tsx`) for zero results, zero reports, or empty history.
- **Error State:** `ErrorState` (`error-state.tsx`) with `role="alert"` and `src/app/error.tsx` boundary.
- **Feedback / Alerts:** `Alert` (`alert.tsx`) supporting `info`, `warning`, `danger`, `success`.

No fake success states are rendered for unconfirmed operations.

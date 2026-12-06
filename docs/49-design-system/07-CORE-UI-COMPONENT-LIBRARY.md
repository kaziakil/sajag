# 07 — Core UI Component Library

**Work Package:** `ST06-PH15-WP01`  
**Location:** `src/components/ui/`

---

## 1. Component Inventory

| Component | File | Variants / Features |
|---|---|---|
| `Button` | `button.tsx` | `default`, `secondary`, `destructive`, `outline`, `ghost`; sizes `sm`, `default`, `lg`; `asChild` via `@radix-ui/react-slot` |
| `Badge` | `badge.tsx` | `scam`, `suspicious`, `clear`, `unknown`, plus neutral/outline variants |
| `Alert` | `alert.tsx` | `info`, `warning`, `danger`, `success` |
| `Card` | `card.tsx` | `Card`, `CardHeader`, `CardContent` |
| `Dialog` | `dialog.tsx` | Accessible modal with `role="dialog"` and `Escape` key handler |
| `Input` / `Textarea` / `Label` | `input.tsx`, `textarea.tsx`, `label.tsx` | Accessible form primitives |
| `Skeleton` / `EmptyState` / `ErrorState` | `skeleton.tsx`, `empty-state.tsx`, `error-state.tsx` | Loading, empty, and alert error states |

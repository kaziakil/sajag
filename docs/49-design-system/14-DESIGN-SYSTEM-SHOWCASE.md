# 14 — Design System Showcase

**Work Package:** `ST06-PH15-WP01`  
**Route:** `/dev/design-system` ([src/app/dev/design-system/page.tsx](../../src/app/dev/design-system/page.tsx))

---

## 1. Access Control

The showcase is gated with:
```ts
if (process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview") {
  notFound();
}
```
It is available in local development and Vercel Preview environments, and returns `404` in public production.

## 2. Demonstrated Surfaces

- Semantic & verdict colour swatches (`--primary`, `--secondary`, `--verdict-*`)
- Mixed Bangla/English/Monospace typography
- `Button` variants, `Badge` verdict variants, `Alert` variants
- `Input`, `Textarea`, `Label`, `Skeleton`, `EmptyState`, `ErrorState` using synthetic placeholders only

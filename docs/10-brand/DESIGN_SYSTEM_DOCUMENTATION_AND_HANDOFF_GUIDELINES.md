# SAJAG (সজাগ) — Design System Documentation & Handoff Guidelines

| Field | Value |
| --- | --- |
| **Document ID** | `BRAND-15` |
| **Status** | Proposed Specification (Pending Owner Approval) |
| **Work Package** | `ST04-PH01-WP03` (Prompt 19) |
| **Target Stack** | Next.js 16 • React 19 • TypeScript • Tailwind CSS v4 • shadcn/ui • Radix UI • Lucide • Motion |

---

## 1. Token-to-Code Mapping Standard

- **CSS Custom Properties (`src/app/globals.css`):** Semantic tokens map directly (e.g., `color.brand.primary` → `--color-brand-primary: #0F2942`, `color.verdict.suspicious.bg` → `--verdict-suspicious-bg: #FFFBEB`).
- **Tailwind v4 `@theme inline`:** Exposes semantic utility classes (`bg-brand-primary`, `text-verdict-scam`, `rounded-card`) without hardcoding hex values inside components.

---

## 2. Naming & Handoff Conventions

- **Component Files:** `PascalCase` or `kebab-case` matching `shadcn/ui` conventions (`src/components/ui/button.tsx`, `src/components/verdict/verdict-card.tsx`).
- **Variant Props:** Use `cva` (Class Variance Authority) with explicit semantic variant names (`variant="primary" | "secondary" | "ghost"`, `verdict="likely_scam" | "suspicious" | "no_red_flags" | "cant_tell"`).
- **Change Management:** Any change to verdict colours, `"Safe"` prohibition rules, or Bangla typography floor (`16px`) requires updating `docs/10-brand/` and `DECISION_LOG.md` before code changes.

# 08 — Form Component System

**Work Package:** `ST06-PH15-WP01`

---

## 1. Form Primitives & Accessibility

- `Label`, `Input`, and `Textarea` in `src/components/ui/` support explicit `htmlFor`/`id` association, keyboard focus rings (`:focus-visible` with `2px solid var(--secondary)`), and disabled states.
- Validation schemas live in `src/lib/validation/forms.ts` and `src/lib/validation/api.ts`.

---

## 2. Privacy-Sensitive Form Guardrails

- Forms and helper alerts explicitly warn citizens: *"আপনার PIN বা OTP কারও সঙ্গে শেয়ার করবেন না।"*
- No UI collects account passwords or PINs for scam checking.

# SAJAG Design System Specification (Stage 1 — Sophisticated Digital Trust)

**Direction:** *Sophisticated Digital Trust* — Institutional credibility, refined fintech clarity, and human-centered digital safety for Bangladesh.

---

## 1. Semantic Color Tokens (`src/app/globals.css`)

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--background` | `#FAF9F6` | Warm editorial page canvas |
| `--surface` | `#FFFFFF` | Primary card, workbench, and form surface |
| `--surface-muted` | `#F2F0EB` | Secondary editorial bands, footer, and inset panels |
| `--surface-elevated` | `#FFFFFF` | Elevated cards and popovers |
| `--foreground` | `#111827` | Primary body & high-contrast ink |
| `--text-secondary` | `#374151` | Supporting body copy |
| `--muted-foreground` | `#525B66` | Captions, metadata, placeholders |
| `--primary` | `#0F2438` | Deep ink navy — authority headings, primary brand & submit |
| `--primary-hover` | `#173450` | Primary hover state |
| `--primary-active` | `#0A1826` | Primary pressed state |
| `--secondary` | `#0D6E66` | Restrained teal — primary safety actions & focus accents |
| `--border` | `#D6D3CD` | Default control & divider border |
| `--border-muted` | `#E7E5E0` | Subtle section & card hairline |
| `--info-bg / border / text` | `#EFF6FF / #93C5FD / #1E3A8A` | Informational notices |
| `--success-bg / border / text` | `#F0FDF4 / #86EFAC / #166534` | Positive confirmation states |
| `--warning-bg / border / text` | `#FFFBEB / #FCD34D / #92400E` | Cautionary advisories |
| `--danger-bg / border / text` | `#FEF2F2 / #DC2626 / #991B1B` | Errors, destructive actions, and high-risk alerts |
| `--verdict-scam-*` | `#FEF2F2 / #DC2626 / #991B1B` | *Likely scam* verdict |
| `--verdict-suspicious-*` | `#FFFBEB / #D97706 / #92400E` | *Suspicious* verdict |
| `--verdict-clear-*` | `#F0FDFA / #0D6E66 / #0D6E66` | *No red flags found* verdict (never implies "safe") |
| `--verdict-unknown-*` | `#F1F5F9 / #64748B / #334155` | *Can't tell* verdict |

---

## 2. Typography Scale (Bangla & English Equal Priority)

Font stack: `Noto Sans Bengali` (`400, 500, 600, 700`) → `Inter` → `system-ui`, paired with `Geist Mono` for machine-readable identifiers and API paths.

- **Display / Hero (`<h1>`):** `1.875rem` → `2.5rem` (`30px–40px`), `font-bold (700)`, `line-height: 1.18`, `tracking-tight`
- **Page Heading (`<h1>`):** `1.5rem` → `1.875rem` (`24px–30px`), `font-bold (700)`, `line-height: 1.25`
- **Section Heading (`<h2>`):** `1.5rem` → `1.875rem` (`24px–30px`), `font-bold (700)`, `line-height: 1.28`
- **Subsection Heading (`<h3>`):** `1rem` → `1.125rem` (`16px–18px`), `font-semibold (600)`, `line-height: 1.35`
- **Body Text:** `1rem` (`16px`), `line-height: 1.65` (accommodates Bangla vowel signs and conjuncts cleanly), constrained to `max-w-xl` / `max-w-2xl`
- **Supporting / Helper Text:** `0.875rem` (`14px`), `line-height: 1.55`, `text-text-secondary`
- **Label / Caption / Metadata:** `0.75rem–0.875rem` (`12px–14px`), `font-medium (500)`

---

## 3. Spacing, Layout & Elevation

- **Containers:** `max-w-6xl` (`1152px`) for primary layouts; `max-w-4xl` (`896px`) for long-form reading; `max-w-md` (`448px`) for focused auth forms.
- **Page Gutters:** `px-4 sm:px-6` (`16px` mobile, `24px` tablet/desktop).
- **Section Rhythm:** `py-12 sm:py-14` (`48px–56px`).
- **Card Padding:** `p-5 sm:p-6` (`CardHeader` & `CardContent`, with `[&:not(:first-child)]:pt-0` on `CardContent`).
- **Border Radii:** `--radius-sm: 0.375rem` (`6px`), `--radius-md: 0.5rem` (`8px`), `--radius-card: 0.75rem` (`12px`).
- **Elevation:** `--shadow-xs` for default cards and controls; `--shadow-elevated` for interactive hover/popovers.

---

## 4. Shared Component Standards (`src/components/ui/`)

- **Buttons (`button.tsx`):** Variants `default`, `secondary`, `outline`, `ghost`, `destructive`, `link`; sizes `default` (`h-11`), `sm` (`h-9`), `lg` (`h-12`), `icon` (`h-11 w-11`); built-in `loading` spinner state and `44px` minimum touch target on primary/icon actions.
- **Form Controls (`input.tsx`, `textarea.tsx`, `select.tsx`, `label.tsx`):** Unified `h-11` (`44px`) height (or `min-h-32` for textarea), `rounded-lg`, `border-border`, `focus-visible:ring-2 focus-visible:ring-secondary/20`, and `aria-[invalid=true]:border-[var(--danger-border)]`.
- **Cards (`card.tsx`):** Variants `default`, `elevated`, `muted`, `inset`, plus optional `interactive` hover lift.
- **Verdicts & Status (`badge.tsx`, `alert.tsx`, `empty-state.tsx`, `error-state.tsx`, `skeleton.tsx`):** Tokenized semantic colors, clear iconography, and accessible `role="alert"` / `role="status"` attributes.

---

## 5. Motion & Accessibility Standards

- **Durations & Easing (`globals.css`, `src/components/motion/primitives.tsx`):** `--duration-fast: 150ms`, `--duration-base: 220ms`, `--duration-slow: 280ms`, `--ease-standard: cubic-bezier(0.22, 1, 0.36, 1)`.
- **SSR & CLS Safety:** Below-the-fold `FadeInSection` / `StaggerGrid` render visible `<div>` markup on SSR and initial hydration (`0` hydration mismatch, `cls: 0`), enabling `opacity`-only entrance transitions post-mount.
- **Reduced Motion:** `<MotionConfig reducedMotion="user">` + CSS `@media (prefers-reduced-motion: reduce)` disables all non-essential transitions and animations.
- **WCAG 2.2 AA:** Minimum `4.5:1` text contrast, visible `:focus-visible` rings, `44×44px` touch targets for primary/mobile actions, semantic landmarks, and explicit `aria-invalid` / `role="alert"` error associations.

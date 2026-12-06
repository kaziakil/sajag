# 04 — Design Tokens Specification

**Work Package:** `ST06-PH15-WP01`  
**Source of Truth:** [src/app/globals.css](../../src/app/globals.css)

---

## 1. Semantic Colour & Verdict Tokens

| Token | Value | Role |
|---|---|---|
| `--background` | `#f8fafc` | Page canvas |
| `--surface` | `#ffffff` | Card and elevated panels |
| `--foreground` | `#0f172a` | Primary text |
| `--primary` | `#0f2942` | Primary brand actions & headings |
| `--secondary` / `--accent` | `#0f766e` | Secondary actions, focus rings |
| `--verdict-scam-*` | `#991b1b` / `#fef2f2` / `#dc2626` | **Likely scam** |
| `--verdict-suspicious-*` | `#92400e` / `#fffbeb` / `#d97706` | **Suspicious** |
| `--verdict-clear-*` | `#0f766e` / `#f0fdfa` / `#0f766e` | **No red flags found** |
| `--verdict-unknown-*` | `#334155` / `#f1f5f9` / `#64748b` | **Can't tell** |

## 2. Shape, Radius & Typography Tokens

- `--radius-sm`: `0.375rem`, `--radius-md`: `0.5rem`, `--radius-card`: `0.75rem`.
- `--font-sans`: `var(--font-noto-bengali), var(--font-inter), system-ui, -apple-system, sans-serif`.
- `--font-mono`: `var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace`.

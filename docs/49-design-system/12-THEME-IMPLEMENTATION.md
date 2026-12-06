# 12 — Theme Implementation

**Work Package:** `ST06-PH15-WP01`

---

## 1. Light-First MVP Theme

- `src/app/globals.css` (`:root { color-scheme: light; }`) and `src/app/layout.tsx` (`viewport.colorScheme = "light"`) establish SAJAG's light-mode primary theme using semantic CSS custom properties.
- Because dark mode is not part of the approved MVP launch scope, no unnecessary theme-switching UI is exposed; semantic tokens allow future dark-theme extension without component rewrites.

# 07 — Frontend Infrastructure

**Work Package:** `ST06-PH14-WP01`

---

## 1. Typography & Bangla Rendering ([src/app/layout.tsx](../../src/app/layout.tsx))

- **Latin Sans:** `Inter` (`--font-inter`, `display: "swap"`)
- **Bangla Sans:** `Noto_Sans_Bengali` (`subsets: ["bengali"]`, weights `400`, `500`, `600`, `700`, `--font-noto-bengali`, `display: "swap"`)
- **Monospace:** `Geist_Mono` (`--font-geist-mono`, `display: "swap"`)
- `<html lang="bn">` sets Bangla as the primary document language, paired with `LocaleProvider` for bilingual support.

---

## 2. Design System, Layout & Accessibility

- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`) + `src/app/globals.css` preserving the approved SAJAG palette, verdict colors, and spacing tokens.
- **Layout Shell:** `SiteHeader`, `<main id="main-content">`, and `SiteFooter` in `RootLayout`.
- **Reduced Motion:** `MotionConfig reducedMotion="user"` wraps the application root.
- **Viewport:** `colorScheme: "light"`, `width: "device-width"`, `initialScale: 1`.

# SAJAG (সজাগ) — Typography & Language Foundation

Documents the font loading, Bengali/Latin script support, and language-aware layout foundation.

---

## 1. Selected Font Stack

Configured via `next/font/google` in `src/app/layout.tsx` (automatically self-hosted at build time with `display: "swap"`):

| Script / Role | Font | CSS Variable |
| :--- | :--- | :--- |
| **Latin Sans** | `Inter` | `--font-inter` |
| **Bengali Sans** | `Noto Sans Bengali` (weights `400`, `500`, `600`, `700`) | `--font-noto-bengali` |
| **Monospace / Technical** | `Geist Mono` | `--font-geist-mono` |

> **Note:** Final comparison against `Geist Sans` (Latin) and `Hind Siliguri` (Bengali) remains open under `DEC-007` for Stage 4 brand/device testing.

---

## 2. Language & Rendering Rules

- Root `<html lang="bn">` sets Bengali as the primary document language; English/Banglish blocks use `lang="en"` where appropriate.
- Body line-height is set to `1.65` in `src/app/globals.css` to accommodate Bengali conjuncts (যুক্তবর্ণ), vowel signs (কার), and mixed Bangla–English lines without vertical clipping.
- **Verification Checklist (Stage 4/6):**
  - Bengali Unicode & conjunct rendering across Android, iOS, and desktop browsers
  - Mixed Bangla–English–number alignment and text wrapping
  - Mobile readability (≥ 16px base body size)

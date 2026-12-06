# SAJAG (সজাগ) — Production Design System Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `FE-04` |
| **Source** | `src/app/globals.css`, `src/app/layout.tsx` |

---

## Implemented Tokens & Typography

- **Brand & Neutrals:** `--primary: #0F2942`, `--secondary: #0F766E`, `--background: #F8FAFC`, `--surface: #FFFFFF`, `--surface-muted: #F1F5F9`, `--border: #CBD5E1`, `--foreground: #0F172A`.
- **Verdicts (Colour + Icon + Label):** `--verdict-scam-*` (`#991B1B`/`#FEF2F2`/`#DC2626`), `--verdict-suspicious-*` (`#92400E`/`#FFFBEB`/`#D97706`), `--verdict-clear-*` (`#0F766E`/`#F0FDFA`/`#0F766E` — never green `"Safe"`), `--verdict-unknown-*` (`#334155`/`#F1F5F9`/`#64748B`).
- **Typography:** `Noto Sans Bengali` (`400`–`700`), `Inter`, `Geist Mono` via `next/font/google` (`display: "swap"`), `16px` base font, `1.65` line height.

# SAJAG (সজাগ) — Sensitive Information Detection

| Field | Value |
| --- | --- |
| **Document ID** | `PREP-06` |
| **File** | `src/server/preprocessing/sensitive-data.ts` |

---

## Detected Categories

Detects `password`, `otp`, `pin`, `nid` (`10`/`13`/`17` digits), `phone` (`01[3-9]XXXXXXXX` / `+8801...`), and `email` across Bangla & English terminology and numerals (`0-9` & `০-৯`), while sparing ordinary prices (`Tk 350`) and 5-digit MFS shortcodes (`16247`). Never claims 100% recall.

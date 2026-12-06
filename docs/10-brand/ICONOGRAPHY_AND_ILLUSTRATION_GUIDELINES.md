# SAJAG (সজাগ) — Iconography & Illustration Guidelines

| Field | Value |
| --- | --- |
| **Document ID** | `BRAND-07` |
| **Status** | Proposed Specification (Pending Owner Approval) |
| **Work Package** | `ST04-PH01-WP03` (Prompt 19) |
| **Icon Library** | `lucide-react` (MIT License) |

---

## 1. Iconography System (`Lucide`)

- **Stroke Weight:** Consistent `2px` (`strokeWidth={2}`) across UI icons (`1.75px` acceptable for `24px+` spot icons).
- **Sizes:** `16px` (inline badges/buttons), `20px` (navigation, input utilities), `24px` (verdict header icons).
- **Label Rule:** Icons for actions (`Paste`, `Clear`, `Report`, `Copy`) must always pair with visible Bangla/English labels, or explicit `aria-label` + tooltip if space-constrained.
- **Canonical Verdict & State Icons:**
  - `Likely scam`: `ShieldAlert`
  - `Suspicious`: `AlertTriangle`
  - `No red flags found`: `Info` (or `CheckCircle2` paired with neutral-teal, never bright-green badge)
  - `Can't tell`: `HelpCircle`
  - Privacy Notice: `Lock` / `EyeOff`
  - External Official Helpline: `PhoneCall`

---

## 2. Illustration Principles

- **Style:** Minimal geometric line/spot diagrams (`≤ 3` colours from the brand palette) used sparingly for `/learn` awareness guides and empty/error states.
- **Homepage Restraint:** **Zero** decorative hero illustrations above the fold on `/`, ensuring the check workspace stays immediately accessible on `360px` screens.
- **Strictly Avoid:**
  - Fear-based imagery (skulls, hackers in hoodies, crying victims, red sirens).
  - Padlocks or shields implying 100% security guarantees.
  - Heavy raster PNGs that inflate mobile data usage.

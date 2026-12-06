# SAJAG (সজাগ) — Brand & Design Decision Register

| Field | Value |
| --- | --- |
| **Document ID** | `BRAND-16` |
| **Work Package** | `ST04-PH01-WP03` (Prompt 19) |

---

## Decisions Requiring Owner Approval (`Gate G2`)

| ID | Topic | Options Considered | Recommended Option | Reasoning & Evidence | A11y / Impl Impact | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`DEC-027`** | Brand Positioning | Civic-tech calm advisor vs. aggressive cyber shield vs. gov-style portal | **Calm Watchfulness / Trusted Advisor** (`BRAND-01`) | Aligns with `PER-P1`–`P3`, avoids false gov authority & fear fatigue. | Guides all copy & tone; zero code blocker. | **Proposed** |
| **`DEC-028`** | Visual Direction | Dir A (Modern Digital Trust) vs. Dir B (Warm Human) vs. Dir C (Cultural Motif) | **Direction A: Modern Digital Trust** (`BRAND-02`) | Best `360px` legibility, bilingual parity, and zero gov-emblem confusion. | Clean Tailwind/shadcn mapping. | **Proposed** |
| **`DEC-029`** | Logo Concept | Watchful Lens vs. Matra Pause vs. Split-Message Lens | **Concept 1: Watchful Lens** (`BRAND-03`) | Embodies *"সজাগ"*, crisp at `16px`, avoids shield/lock clichés. | Needs DPDT trademark check & SVG craft. | **Proposed** |
| **`DEC-030`** | Colour System | Deep Navy + Teal vs. Bright Green/Blue vs. Red-led | **Deep Navy `#0F2942` + Teal `#0F766E`** (`BRAND-04`) | Reserves red/amber strictly for risk; `14.8:1` & `5.47:1` contrast. | CSS custom properties in `globals.css`. | **Proposed** |
| **`DEC-007` / `DEC-031`** | Typography | `Noto Sans Bengali` + `Inter` vs. `Hind Siliguri` + `Geist Sans` | **`Noto Sans Bengali` + `Inter` + `Geist Mono`** (`BRAND-05`) | Best conjunct clarity at `16px`; `Inter` tabular numbers match weight. | Already wired in `layout.tsx`; needs Android check. | **Proposed** |
| **`DEC-032`** | Dark Mode Scope | Full MVP dark mode vs. Light Mode Primary + dark tokens ready | **Light Mode Primary (defer dark UI to Phase 3/Post-MVP)** | Halves 4-verdict contrast QA while keeping dark tokens ready. | Tokens structured in `globals.css`. | **Proposed** |
| **`DEC-033`** | Component System | Custom CSS vs. shadcn/ui + Radix + Lucide | **shadcn/ui + Radix + Lucide** (`BRAND-08`) | Matches approved stack, built-in keyboard/ARIA support. | Zero new framework needed. | **Proposed** |
| **`DEC-034`** | Verdict Visual Language | Numeric `%` + green `"Safe"` vs. 4-tier icon+text+neutral teal | **4-Tier Icon+Colour+Label + Evidence Distinction** (`BRAND-09`) | Enforces `DEC-017`/`DEC-019` honesty and Verified vs. Unverified clarity. | Core `VerdictCard` component contract. | **Proposed** |

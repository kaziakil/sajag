# SAJAG (সজাগ) — Screen & Interaction Specification

**Date:** 2026-12-06  
*(Behavioural and content specification for Stage 4 UX/UI design — final visual identity deferred to Stage 4.)*

| # | Screen / View | Initial / Empty State | Loading & Success | Error, Mobile & Accessibility |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Homepage (`/`)** | Value prop + tabbed Message/URL checker + recovery CTA | Instant SSR render | Single-column mobile; `<main>` landmark; Bangla/EN toggle |
| **2–3** | **Message & URL Checkers** | Placeholder guidance + synthetic sample chips | Inline validation; `aria-busy="true"` | `400`/`429` inline alert with `role="alert"` |
| **4–5** | **Loading & Result Card** | Skeleton with `aria-live="polite"` | 4-verdict badge (icon+text+colour), `reason_code` list, limitations box, action buttons | Never relies on colour alone; `No red flags` shows disclaimer |
| **6** | **Feedback Widget** | 3-option decision-change prompt | Anonymous `POST`, instant thank-you state | Non-blocking if offline |
| **7** | **Report Form (`/report`)** | Credential warning banner + unchecked research opt-in | Submitting spinner → tracking ID receipt | Prevents submit without moderation consent |
| **8–9** | **Intelligence Directory & Detail** *(Phase 3)* | Search input + *"Absence ≠ Safe"* notice | Verified indicator cards + appeal button | Empty search state explains verification rules |
| **10–12** | **Learn, Help & Privacy Pages** | Categorised guides + emergency helpline cards (`16247`, `16167`, `999`, `scamcheck.gov.bd`) | Static/ISR fast load | Plain Bangla (`≥ 16px`, `1.65` line-height) |
| **13–15** | **Admin Dashboard, Review & Intel Mgmt** | MFA-gated queue summary | Side-by-side redacted evidence + state controls | `401`/`403` redirect; `409` conflict banner |

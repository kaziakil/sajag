# SAJAG (সজাগ) — Public Application Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `PROTO-03` |
| **Implemented Routes** | `/`, `/report`, `/learn`, `/learn/[slug]`, `/about`, `/privacy` |

---

## Implemented Public Shell & Homepage

- **Global Prototype Banner & Skip Link (`SiteHeader`):** Explicitly labels the app as a simulated prototype and provides keyboard skip navigation to `#main-content`.
- **Navigation (`SiteHeader` & `SiteFooter`):** Responsive desktop links (`Check`, `Report`, `Scam Guides`, `About`) + mobile slide-over drawer + persistent `বাংলা | EN` toggle + civic disclaimer & official BD helplines (`999`, `16247`, `16167`) in footer.
- **Homepage (`src/app/page.tsx`):** Above-the-fold Bangla headline, unified `CheckerWorkspace`, 3-step *How SAJAG Works* cards, Awareness Guide preview, Privacy & Honest Limits card, and Anonymous Report CTA.

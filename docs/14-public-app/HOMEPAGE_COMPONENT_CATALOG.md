# SAJAG (সজাগ) — Homepage Component Catalog

| Field | Value |
| --- | --- |
| **Document ID** | `PUB-APP-05` |
| **File** | `src/components/home/homepage-sections.tsx` |

---

## Reusable Section Components

- `HeroSection`
- `QuickCheckSection`
- `HowItWorksSection`
- `VerdictExplanationSection`
- `CommonScamsSection`
- `ReportAndPrivacySections`
- `FinalCTASection`

All components pull text strictly from `useLocale().t` (`src/lib/localization/dictionary.ts`) with zero hardcoded UI strings.

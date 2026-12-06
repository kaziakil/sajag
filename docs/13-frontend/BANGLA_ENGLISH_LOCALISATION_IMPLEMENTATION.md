# SAJAG (সজাগ) — Bangla & English Localisation Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `FE-08` |
| **Files** | `src/lib/localization/dictionary.ts`, `src/lib/localization/context.tsx` |

---

## Implementation

- **Bangla Default (`bn`):** `<html lang="bn">` set on initial SSR render; `LocaleProvider` uses `useSyncExternalStore` + `localStorage` (`sajag_prototype_locale`) so toggling `বাংলা | EN` updates UI copy and `document.documentElement.lang` without reloading or clearing draft inputs.
- **Centralised Dictionary (`UI_COPY`):** Separates Bangla (`bn`) and English (`en`) copy cleanly with strict TypeScript keys.
- **Privacy:** Stores only `"bn" | "en"` preference locally; zero PII stored.

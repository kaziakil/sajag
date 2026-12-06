# SAJAG (সজাগ) — Localisation Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `PROTO-10` |
| **Files** | `src/lib/localization/context.tsx`, `src/lib/localization/dictionary.ts` |

---

## Implemented Bilingual Behaviour

- **Default Locale:** Bangla (`bn`) on initial render, updating `<html lang="bn|en">` via `useEffect`.
- **Zero-Reload Switching:** `LocaleProvider` uses `useSyncExternalStore` + `localStorage` (`sajag_prototype_locale`) so toggling `বাংলা | EN` in the header switches navigation, hero, checker labels, validation errors, 4-verdict labels, feedback, reporting, awareness, and trust pages instantaneously without losing draft input text.
- **Mixed Script & Typography:** `Noto Sans Bengali` + `Inter` + `Geist Mono` with `16px` base font and `1.65` line height.

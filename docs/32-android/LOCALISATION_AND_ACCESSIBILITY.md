# Localisation and Accessibility

## 1. Bangla-First Design (`src/core/localisation/i18n.ts`)
All UI copy, navigation tabs, verdict labels, warnings, and error states are centralised in `MOBILE_DICTIONARY` (`bn` and `en`) with no hardcoded user-facing strings in feature screens.

## 2. Typography & Accessibility
- Evaluates `Noto Sans Bengali` (primary, matching web) and `Hind Siliguri` for mobile legibility across mixed Bangla/English text.
- Enforces `48dp` minimum touch targets, `accessibilityRole="button"`, dynamic font scaling, and colour + text + icon verdict indicators.

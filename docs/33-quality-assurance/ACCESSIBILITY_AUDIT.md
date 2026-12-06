# Accessibility Audit (Web & Android)

## 1. Web WCAG 2.2 AA Automated Verification
- `@axe-core/playwright` (`tests/e2e/smoke.spec.ts`) executed against `/`, `/check/message`, `/check/url`, `/report`, `/learn`, `/about`, `/privacy`, `/admin/login`, and `/_not-found` with `0` accessibility violations.
- Mobile `360x800` drawer navigation opens, closes, and passes with zero horizontal overflow.

## 2. Android Accessibility Status
- `SAJAG_SPACING.minTouchTargetDp = 48` enforced in `android-app/src/core/design-system/tokens.ts`.
- Risk verdicts never rely on colour alone (colour + text label + icon semantics).
- Live TalkBack screen-reader testing on physical Android devices remains pending (`ANDROID_INTEGRATION_QA.md`).

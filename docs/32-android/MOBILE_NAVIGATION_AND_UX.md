# Mobile Navigation and UX

## 1. Five-Tab Primary Navigation (`(tabs)/_layout.tsx`)
1. **Home (`হোম`)**: Branding, prominent Message & URL check CTAs, Share-to-Check onboarding card, safety reminder.
2. **Check (`যাচাই`)**: Tabbed Message/URL checker, Share-to-Check confirmation banner, OTP/PIN privacy warning.
3. **Alerts (`সতর্কতা`)**: Verified public scam alert feed with offline cache fallback.
4. **Learn (`শিখুন`)**: Awareness guides, quizzes, glossary, and FAQs fetched from `/api/v1/awareness`.
5. **Account (`অ্যাকাউন্ট`)**: Optional sign-in, personal dashboard summary, privacy & permission transparency.

## 2. Accessibility & Small-Screen Support
- Minimum `48dp` touch targets (`SAJAG_SPACING.minTouchTargetDp`).
- Risk communicated via colour + text label + icon semantics (never colour alone).

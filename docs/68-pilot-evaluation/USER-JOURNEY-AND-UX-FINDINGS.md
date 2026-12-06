# User Journey and UX Findings — SAJAG

## 1. Observed Findings vs. Open Questions
- **Verified in Automated UI/E2E Tests:** Homepage, `/check/message`, `/check/url`, `/results/[id]`, `/report`, `/learn`, `/dashboard`, and `/admin` render cleanly in Bangla and English without console/accessibility test regressions.
- **Unverified Field UX Questions (Require Stage B):**
  1. Whether ordinary Bangladeshi users reliably distinguish `"No red flags found"` from `"Guaranteed safe"`.
  2. Whether the proactive secret warning (`hasLikelySensitiveSecret`) prevents users from pasting live bKash/Nagad PINs or OTPs.
  3. Real-device Android mobile readability across low-end `360px` screens on 3G/4G connections.
- **Rule:** Preserve the approved SAJAG design system; defer UI changes until Stage B/C evidence justifies them.

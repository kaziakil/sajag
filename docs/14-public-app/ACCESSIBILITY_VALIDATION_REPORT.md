# SAJAG (সজাগ) — Accessibility Validation Report

| Field | Value |
| --- | --- |
| **Document ID** | `PUB-APP-08` |

---

## Observed WCAG 2.2 AA Verification

- **Automated Checks (`axe-core` via Playwright):** `0` `wcag2a`/`wcag2aa`/`wcag22aa` violations across `/`, `/check/message`, `/check/url`, `/report`, `/learn`, `/about`, `/privacy`, and `/non-existent-route-check` on both desktop `chromium` and `mobile-chrome` (`360×800`).
- **Keyboard & Focus:** Skip link, `Esc` dismissal + focus return on mobile drawer, `aria-current="page"`, and non-colour verdict badges verified.
- **Pending:** Manual physical screen-reader (TalkBack/VoiceOver) and physical Android testing remain to be conducted.

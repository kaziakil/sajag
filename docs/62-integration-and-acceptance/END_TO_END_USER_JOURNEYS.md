# End-to-End User Journeys

1. **First-Time Visitor:** Opens `/`, switches `bn`/`en`, accesses checkers anonymously without registration, views limitations and `/learn`.
2. **Message Checking:** `/check/message` -> OTP/PIN warning -> `POST /api/v1/analyze/message` -> `VerdictResultCard`.
3. **URL Checking:** `/check/url` -> SSRF/scheme guard -> `preprocessUrl()` (zero outbound fetch) -> `POST /api/v1/analyze/url` -> `VerdictResultCard`.
4. **Result, Feedback & Reporting:** `ResultDashboard` -> `POST /api/v1/feedback` or `/report?ref=...&url=...` -> `POST /api/v1/reports`.
5. **Authenticated User Dashboard:** `/dashboard/*` with session ownership & IDOR protection.
6. **Admin & Moderator:** `/admin/*` with RBAC, report queue, intelligence lifecycle, and audit logs.
7. **Public Awareness & Alerts:** `/learn/*` and `/intelligence` showing only published, active records.

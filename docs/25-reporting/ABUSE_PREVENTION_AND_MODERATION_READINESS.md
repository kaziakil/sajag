# Abuse Prevention and Moderation Readiness

## Controls
- Rate limited to `5` submissions per `300` seconds per client (`RATE_LIMIT_POLICIES.reports`).
- Strict Zod validation + SSRF guard on optional URLs + PII redaction + 90-day retention (`purgeAfter`).
- Reports land in `user_reported` status ready for staff moderation triage.

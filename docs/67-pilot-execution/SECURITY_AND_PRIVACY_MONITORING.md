# Security and Privacy Monitoring — SAJAG

## 1. Continuous Safeguard Checks
- **Code/Unit Safeguards Verified:** `tests/unit/security-hardening.test.ts` (`4/4`), `tests/unit/auth-rbac.test.ts` (`3/3`), `pnpm audit --audit-level=high --prod` (`0` high/critical).
- **Analytics Boundary Verified:** `src/lib/analytics/events.ts` rejects raw messages, raw URLs, OTPs, and personal identifiers.

## 2. Live Pilot Privacy Incident Triggers (Active Upon `DEC-012` + Stage B)
Investigate immediately and pause stage if:
1. Raw submitted messages or URLs appear in analytics or Sentry payloads.
2. Unredacted PIN/OTP/NID strings persist in secondary storage.
3. Optional intelligence/training consent is bypassed.
4. Deleted user records remain accessible after `/api/v1/dashboard/data/delete`.

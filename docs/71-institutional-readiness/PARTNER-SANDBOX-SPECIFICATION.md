# Partner Sandbox Specification — SAJAG

- **Foundation:** Built on `src/server/ecosystem/partner-sandbox.ts` (`tests/unit/ecosystem-partner.test.ts` verified).
- **Strict Isolation:** Sandbox partners (`environment: "sandbox"`) operate exclusively on synthetic scenarios (`sandbox: true` labeling) and **never** access production participant data or production credentials.
- **Synthetic Test Suite (8 Scenarios):** Legitimate bank alert, MFS impersonation, OTP/PIN request, fake refund notice, phishing URL, suspicious job offer, ambiguous input, and unsupported/oversized input.
- **Live Hosting Blocker (`DEC-012`):** Publicly reachable sandbox endpoint awaits `DEC-012` staging deployment.

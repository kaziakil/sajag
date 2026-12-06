# Continuous Safety Monitoring — SAJAG

## Immediate Review & Pause Triggers
1. **Repeated Legitimate Financial False Positives:** Legitimate MFS/bank notifications repeatedly flagged `likely_scam`.
2. **Misleading Reassurance:** Known dangerous patterns repeatedly receiving `no_red_flags` due to pipeline errors.
3. **Unverified Intelligence Publication:** Unverified user allegations appearing publicly.
4. **Sensitive Data Exposure / Auth Breach:** Any unredacted PII/OTP exposure or RBAC/MFA bypass.

- **Authority:** Project Owner or designated Incident Lead can immediately pause affected cohorts/features using `SUPPORT-AND-INCIDENT-RUNBOOKS.md`.
- **Implementation Gap (`DEC-012`):** Automated Sentry/alerting webhooks await `DEC-012` provisioning.

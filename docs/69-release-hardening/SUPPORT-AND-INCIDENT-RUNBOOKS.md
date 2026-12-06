# Support and Incident Runbooks — SAJAG

1. **Detection-Quality Incident:** Capture redacted sample -> create holdout regression test -> assess FPR/FNR impact -> follow `PILOT_CHANGE_CONTROL_REGISTER.md`.
2. **Incorrect High-Impact Verdict:** Triage P1 -> review evidence fusion trace -> clarify guidance or schedule rule fix with regression test.
3. **Sensitive-Data Exposure:** Pause affected stage immediately (P0) -> purge exposed record -> verify `redactSensitiveTokens()` -> notify owner & affected user.
4. **Suspected Account Compromise:** Revoke session -> rotate `BETTER_AUTH_SECRET` if systemic -> audit `src/server/admin/audit.ts`.
5. **Threat-Intel Integrity Issue:** Set indicator `status = 'retracted'` -> audit affected results -> record correction log.
6. **Database / Service Outage:** Verify `/api/v1/health/ready` (`503`) -> check Neon `sin1` -> restore PITR branch if needed (`DISASTER_RECOVERY_PLAN.md`).
7. **External Provider Failure:** Trigger graceful `cant_tell` / `503` degradation (`BUSINESS_CONTINUITY_PLAN.md`) without fabricating safety.
8. **Participant Complaint / Harm Report:** Log ticket -> pause if P0/P1 safety risk -> execute withdrawal/deletion if requested.

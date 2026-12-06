# Incident Response Plan

## 1. Incident Categories & Severity
- **Sev-1 (Critical):** Credential/DB compromise, unauthorised personal data exposure, malicious intelligence publication.
- **Sev-2 (High):** Privilege escalation, sustained API abuse, service outage.
- **Sev-3 (Medium):** Isolated validation defect or non-sensitive integration failure.

## 2. Response Stages
1. **Detection & Triage** -> 2. **Containment** (revoke sessions, disable compromised staff accounts, expire/revoke poisoned intelligence indicators, rotate `BETTER_AUTH_SECRET`/DB keys) -> 3. **Investigation** (review immutable audit logs) -> 4. **Eradication & Recovery** -> 5. **Notification Assessment** (with qualified Bangladesh counsel) -> 6. **Post-Incident Review**.

## 3. Tabletop Exercise (Synthetic Scenario)
**Scenario:** Suspected coordinated false-report poisoning targeting a legitimate merchant domain.  
**Simulated Actions:** Moderator flags coordinated submissions -> `intelligence:revoke` removes indicator immediately -> audit log traces source -> rate-limit rules tightened. Result: Zero unverified auto-publication occurred due to separation of duties.

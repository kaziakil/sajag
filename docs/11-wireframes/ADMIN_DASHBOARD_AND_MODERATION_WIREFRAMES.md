# SAJAG (সজাগ) — Admin Dashboard & Moderation Wireframes (`ADM-001`–`ADM-008`)

| Field | Value |
| --- | --- |
| **Screen IDs** | `ADM-001` (Login), `ADM-002` (Overview), `ADM-003` (Report Queue), `ADM-004` (Report Detail & Actions), `ADM-005` (Indicators), `ADM-006` (Sources), `ADM-007` (Mod History & Audit Log), `ADM-008` (Users/Roles & Rules — RBAC Super-Admin) |
| **Auth** | Better Auth + MFA + RBAC (`DEC-015`, `DEC-025`) |

---

## 1. Desktop-First Admin Wireframes (`≥ 1024px`)

```text
ADM-001: STAFF LOGIN                   ADM-002 / ADM-003: QUEUE & OVERVIEW
+----------------------------------+   +--------+-----------------------------------+
| SAJAG Staff Portal (MFA)         |   |Overview| Pending: 14 | Escalated: 3        |
| Email: [_______________________] |   |Queue   | [Search...] [Cat▾] [Priority▾]    |
| Pass:  [_______________________] |   |Indicat.|-----------------------------------|
| [        Continue to MFA       ] |   |Sources | ID     | Cat | Sev | Status | Act |
+----------------------------------+   |Audit   | rep_01 | MFS | High| Pending|Rev  |
                                       |Roles*  | rep_02 | URL | Med | Escal. |Rev  |
                                       +--------+-----------------------------------+

ADM-004: REPORT DETAIL & MODERATION CONTROLS (Split Pane)
+------------------------------------+-------------------------------------+
| PII-REDACTED EVIDENCE              | MODERATION DECISION (RBAC-Gated)    |
| Category: MFS  | Channel: SMS      | Provenance: User Report (Unverified)|
| Content: "Apnar [BRAND] block...   | Automated Signals: CREDENTIAL_REQ   |
| [PHONE_MASKED] link: bkash[.]xyz"  |-------------------------------------|
|------------------------------------| Mandatory Reason Code: [Select...▾] |
| Extracted IOCs: bkash[.]xyz        | [Approve & Tag] [Hold/Escalate]     |
| Review History: None               | [Reject]        [Publish/Withdraw*] |
+------------------------------------+-------------------------------------+
```

---

## 2. Administrative Safety & Tablet Adaptation

- **Confirmation Modals:** `Publish`, `Correct`, `Withdraw`, and `Reject` require a confirmation modal with mandatory reason code so zero accidental public changes occur.
- **PII Protection:** Raw unredacted reporter metadata is never displayed; masked tokens (`[PHONE_MASKED]`, `[OTP_MASKED]`) are enforced server-side.
- **Tablet (`768px–1023px`):** Sidebar collapses to drawer; `ADM-004` stacks Decision Controls below Redacted Evidence.

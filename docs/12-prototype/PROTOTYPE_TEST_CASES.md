# SAJAG (সজাগ) — Prototype Test Cases

| Field | Value |
| --- | --- |
| **Document ID** | `PROTO-13` |

---

## Structured Verification Scenarios

| ID | Scenario | Expected Result |
| :--- | :--- | :--- |
| `TC-01` | Open `/` in Bangla default | Bangla headline, tabs, privacy notice visible |
| `TC-02` | Type draft text, toggle `বাংলা` → `EN` | UI switches to English; draft text preserved |
| `TC-03` | Submit empty message | Inline validation error (`>= 10 chars`) |
| `TC-04` | Run Fake bKash SMS sample | Renders `Likely scam` with red icon/border & actions |
| `TC-05` | Run Banglish Parcel sample | Renders `Suspicious` with amber icon/border |
| `TC-06` | Run Routine Delivery / `example.com` sample | Renders `No red flags found` + non-`"Safe"` disclaimer |
| `TC-07` | Run short `"Call me back..."` sample | Renders `Can't tell` with dashed slate badge |
| `TC-08` | Enter `javascript:alert(1)` or `127.0.0.1` in URL mode | Blocked with inline scheme/private-IP error |
| `TC-09` | Expand `<details>` + submit Feedback (`FDB-001`) | Metadata visible; feedback modal/buttons confirm |
| `TC-10` | Submit `/report` with `alreadyAffected` checked | Shows emergency helpline box & confirmation ID |
| `TC-11` | Search & open `/learn` → `/learn/[slug]` | Filters guides; article renders with CTA to `/` |
| `TC-12` | Open `/admin`, filter queue, Approve `rep_sim_001` | Confirmation dialog updates status & audit log |
| `TC-13` | Enter `[sim:network_error]` or `[sim:timeout]` | Shows friendly error + Retry preserving draft |

# SAJAG — Administrative UX & Moderation Workflow

| Field | Value |
| --- | --- |
| **Document ID** | `UX-11` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |
| **Routes** | `/admin/login`, `/admin/moderation`, `/admin/audit` |
| **PRD Mapping** | `FR-08`, `FR-09`, `DEC-015` |

---

## 1. Target User & Context

- **Persona:** `PER-I1` (Trained SAJAG Moderator / Threat Analyst).
- **Form Factor:** Desktop-first (`≥ 1024px`, responsive fallback for tablet), keyboard-efficient, strictly authenticated via RBAC + MFA (`DEC-015`).

---

## 2. Moderation Queue Workspace (`/admin/moderation`)

### 2.1 Layout
- **Left / Top Filter Bar:** Status (`Pending`, `Needs Second Review`, `Approved`, `Rejected`), Category, Channel, Duplicate Cluster count, and Search.
- **Main Queue Table:** Report ID, Submitted Timestamp, Category, Channel, Extracted Indicators (masked/defanged), Duplicate Count, Automated Triage Signal.
- **Detail Inspection Drawer / Split Pane:**
  1. **PII-Redacted Content View:** Shows masked message (`[PHONE_MASKED]`, `[OTP_MASKED]`)—raw unredacted PII is never exposed by default.
  2. **Extracted IOCs:** Defanged URLs, domain age/WHOIS summary, matched rules/ML signals.
  3. **Action Panel (Mandatory Reason Code):**
     - `Approve & Tag IOC` (promotes verified domain/pattern to threat store)
     - `Hold / Escalate` (for ambiguous or high-impact cases)
     - `Reject / False Positive` (requires selecting reason: *Not a scam*, *Duplicate*, *Insufficient data*, *Spam/abuse*)

---

## 3. Audit & Model Calibration View (`/admin/audit`)

- Displays immutable audit log of every moderator action (who, when, action, reason code).
- Shows aggregated verdict distribution and false-positive feedback trends (zero raw user PII) to guide rule/model updates.

# SAJAG — Core User Journeys & Flow Diagrams

| Field | Value |
| --- | --- |
| **Document ID** | `UX-04` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |
| **Journeys Covered** | Journeys A through H (Public + Moderator) |

---

## 1. Journey A — First-Time Anonymous Message Check (Bangla / Banglish / Mixed)

**Goal:** A user receives a suspicious SMS/WhatsApp message and gets a clear, evidence-based verdict before acting.

```mermaid
flowchart TD
    A1["User lands on / (Bangla default)"] --> A2["Sees promise & single input box above fold"]
    A2 --> A3["Taps Paste or types suspicious message"]
    A3 --> A4{"Client-side PII check\n(OTP/PIN/NID pattern?)"}
    A4 -- "Detected" --> A5["Non-blocking inline banner: Remove PIN/OTP before checking"]
    A4 -- "Clean" --> A6["User taps 'চেক করুন (Check)'"]
    A5 --> A6
    A6 --> A7["Loading state (< 2.5s target) with calm status text"]
    A7 --> A8{"API Outcome"}
    A8 -- "Success" --> A9["Display 4-tier Verdict Card + Reasons + Next Steps"]
    A8 -- "Network/Timeout" --> A10["Friendly retry state + offline caution tips"]
    A9 --> A11["Optional 1-tap feedback: Did this help you decide?"]
```

---

## 2. Journey B — Checking a Suspicious URL / Shortened Link

**Goal:** A user wants to verify a link before tapping it.

```mermaid
flowchart TD
    B1["User pastes URL in Check box or switches to 'Link / URL' tab"] --> B2["Client validates URL syntax & strips accidental spaces"]
    B2 -- "Invalid format" --> B3["Gentle inline hint: Paste full link or switch to Message mode"]
    B2 -- "Valid URL" --> B4["User taps 'লিংক চেক করুন'"]
    B4 --> B5["Safe backend inspection (redirects, domain age/lookalike, threat intel)"]
    B5 --> B6["Verdict Card + Domain Breakdown (e.g., lookalike warning, redirect target)"]
    B6 --> B7["Safety rule reminder: Never log in via unverified links"]
```

---

## 3. Journey C — Interpreting "No Red Flags Found" or "Can't Tell" Safely

**Goal:** Prevent false confidence when SAJAG does not detect known scam markers.

```mermaid
flowchart TD
    C1["Result returns 'No red flags found' or 'Can't tell'"] --> C2["Neutral slate/blue badge (NEVER green 'Safe')"]
    C2 --> C3["Explicit honesty notice: New scams may not show known signs"]
    C3 --> C4["Displays 2-3 baseline verification steps (call official helpline, check domain)"]
    C4 --> C5{"User still feels unsure?"}
    C5 -- "Yes" --> C6["Link to /learn guide or /report if they confirmed fraud"]
    C5 -- "No" --> C7["User checks another item or exits safely"]
```

---

## 4. Journey D — Submitting a Scam Report (Anonymous)

**Goal:** A user reports a confirmed or suspected scam message/URL/number to help protect others without exposing their own identity.

```mermaid
flowchart TD
    D1["User clicks 'রিপোর্ট করুন' (from nav or Verdict Card)"] --> D2["If coming from Verdict Card, pre-fill redacted snippet/URL"]
    D2 --> D3["User selects Scam Category + Channel (SMS/WhatsApp/FB/Call)"]
    D3 --> D4["Optional: Scammer phone/URL + short note (with PII mask warning)"]
    D4 --> D5["User confirms privacy notice & submits"]
    D5 --> D6["Confirmation screen: Report queued for moderation + Victim support tips if money/code already shared"]
```

---

## 5. Journey E — Switching Language (`বাংলা <-> English`)

1. User taps **বাংলা | EN** toggle in header.
2. All UI labels, navigation, placeholders, verdict explanations, and error messages switch immediately.
3. Unsubmitted text in the check input box is **preserved**; if a result is already visible, UI labels adapt or offer instant re-render in the chosen language.

---

## 6. Journey F — Accessing Scam Awareness Guides (`/learn`)

1. User taps **সচেতনতা / Scam Guides** in navigation or clicks a "Learn about this tactic" link inside a Verdict Card.
2. Views scannable cards grouped by real Bangladeshi scam tactics (MFS block scare, OTP theft, fake courier, task scam).
3. Opens a guide showing: *How the scam works*, *Real example (anonymised)*, *Red flags to spot*, and *Check a message now* CTA.

---

## 7. Journey G — Returning User / Victim Emergency Path

If a user indicates during reporting or on a verdict screen that they **already shared an OTP, PIN, or sent money**, SAJAG immediately surfaces a calm **Emergency Damage-Control Checklist**:
1. Contact official MFS/bank helpline immediately to freeze account/change PIN.
2. Do not pay "recovery fees" to anyone claiming they can get money back.
3. Preserve screenshots/transaction IDs and contact `999` / Cyber Police.

---

## 8. Journey H — Moderator Review Flow (`/admin/moderation`)

```mermaid
flowchart TD
    H1["Moderator signs in (/admin/login) with MFA/RBAC"] --> H2["Opens Pending Reports Queue sorted by severity & duplicates"]
    H2 --> H3["Inspects PII-redacted content, extracted IOCs, and automated score"]
    H3 --> H4{"Decision"}
    H4 -- "Approve IOC" --> H5["Tags scam type & promotes indicator to verified threat store"]
    H4 -- "Needs More Info / Hold" --> H6["Flags for secondary review"]
    H4 -- "Reject / False Positive" --> H7["Marks dismissed with mandatory reason code"]
    H5 & H6 & H7 --> H8["Immutable Audit Log entry recorded"]
```

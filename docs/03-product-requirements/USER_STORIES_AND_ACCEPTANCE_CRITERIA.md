# SAJAG (সজাগ) — User Stories & Acceptance Criteria

**Date:** 2026-12-06  
*(20 Core User Stories & 20 Testable Given–When–Then Acceptance Criteria across all MVP modules.)*

---

## Message & URL Analysis (`US-ANL`, `US-URL`, `US-RES`)

- **US-ANL-001** *(Must)*: As an MFS user, I want to paste a suspicious Bangla/Banglish/English SMS without logging in, so that I can check for fraud signs before acting.
  - **AC-ANL-001 (Empty/Invalid Input):** *Given* the message checker is open, *When* the user submits empty/whitespace text or >2,000 chars, *Then* SAJAG blocks submission, shows an inline Bangla/EN validation error, and keeps focus accessible.
  - **AC-ANL-002 (Valid Analysis):** *Given* valid text (10–2,000 chars), *When* analysis completes, *Then* SAJAG displays 1 of the 4 approved verdicts, `reason_code` explanations, limitations, and next steps with zero login prompt.
- **US-ANL-002** *(Must)*: As a user who accidentally pasted an OTP/PIN, I want SAJAG to mask secrets automatically, so that my credentials are never logged or stored.
  - **AC-ANL-003 (Secret Masking):** *Given* input containing a 4–6 digit OTP/PIN pattern, *When* processed by the backend, *Then* `[REDACTED_OTP]` replaces the secret before logging or consented storage.
- **US-URL-001** *(Must)*: As a smartphone user, I want to check an unfamiliar URL before tapping it, so that I can avoid phishing or `.apk` malware.
  - **AC-URL-001 (Malformed/Unsafe Scheme):** *Given* a `javascript:` or private-IP URL, *When* submitted, *Then* SAJAG rejects it with `400` and never performs an outbound fetch.
  - **AC-URL-002 (Provider Unavailable):** *Given* PhishTank/external intel is unavailable and no local rule fires, *When* checking an unknown URL, *Then* SAJAG returns `Can't tell` with a limitation notice and never labels it legitimate.
- **US-RES-001** *(Must)*: As a user receiving `No red flags found`, I want clear limitations, so that I do not mistake it for a guarantee of safety.
  - **AC-RES-001 (No "Safe" Guarantee):** *Given* no warning signs are found, *When* rendered, *Then* the UI shows `"No red flags found"` (never `"Safe"` or `%`) plus an explicit non-guarantee disclaimer.
- **US-RES-002** *(Must)*: As a user encountering rate limiting or a backend timeout, I want a clear recovery message, so that I know to verify via official channels.
  - **AC-RES-002 (Degraded/Rate-Limit):** *Given* HTTP `429` or `503`, *When* returned, *Then* SAJAG shows a calm Bangla/EN retry notice and official MFS/police helpline links.

## Feedback, Reporting, Education & Intelligence (`US-FBK`, `US-REP`, `US-EDU`, `US-INT`)

- **US-FBK-001** *(Must)*: As a user viewing a verdict, I want to indicate whether it changed or confirmed my decision, so that SAJAG improves without tracking my raw message.
  - **AC-FBK-001:** *Given* a verdict is shown, *When* the user submits feedback, *Then* `/api/v1/feedback` stores only anonymous outcome metadata (zero raw message text) and shows confirmation.
- **US-REP-001** *(Must/Should)*: As a scam recipient, I want to submit a redacted report with explicit consent, so that moderators can review it without exposing my identity.
  - **AC-REP-001 (Credential Warning):** *Given* `/report` is open, *When* viewed, *Then* an explicit Bangla/EN warning prohibits OTPs, PINs, passwords, and full account numbers.
  - **AC-REP-002 (Consent Gate):** *Given* a report submission, *When* research opt-in is unchecked, *Then* the report enters `user_reported` moderation only and is excluded from research datasets.
- **US-EDU-001** *(Must)*: As a user who already shared an OTP or sent money, I want immediate non-judgmental recovery steps, so that I can contact `16247`/`16167`/`999`/`scamcheck.gov.bd` fast.
  - **AC-EDU-001:** *Given* `/learn/help` is opened, *When* selecting "Sent money", *Then* verified helplines and non-reversal disclaimers are displayed clearly.
- **US-INT-001** *(Should)*: As a user, I want to search verified scam domains and submit a correction/appeal if an entry is wrong, so that public intelligence stays accurate.
  - **AC-INT-001:** *Given* a search on `/intelligence`, *When* results render, *Then* only `verified` indicators appear (never `user_reported`), each with last-reviewed date and an appeal link.

## Administration, Security & Accessibility (`US-ADM`, `US-SEC`, `US-GEN`)

- **US-ADM-001** *(Must)*: As a moderator/intel reviewer, I want MFA-protected role-based access to triage reports and publish/dispute indicators with audit logs.
  - **AC-ADM-001 (RBAC & Audit):** *Given* an unauthenticated or `moderator`-only user attempting `verified` publication or role changes, *When* requested, *Then* `401`/`403` is returned; valid actions write an immutable audit entry.
- **US-GEN-001** *(Must)*: As a Bangla-first mobile user, I want keyboard/screen-reader accessibility and instant language switching, so that I can use SAJAG on any device.
  - **AC-GEN-001:** *Given* any public page, *When* audited with `axe-core` and keyboard Tab navigation, *Then* zero critical WCAG 2.2 AA violations occur and Bangla/English text renders cleanly.

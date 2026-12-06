# 05 — MVP User Journeys and Acceptance Flows (Prompt 56)

**Work Package:** `ST06-PH13-WP01`  
**Core Promise:** *"Before you send money or share a code, check it here."*

---

## 1. Critical End-to-End Acceptance Flows

Every flow below must pass against the **live staging deployment** (and physical Android device for Flow 5) before Gate G4 approval.

### Flow 1: Anonymous Citizen Suspicious Message / URL Check
1. User opens SAJAG home page in Bangla (default) or English on mobile/desktop.
2. User pastes a suspicious bKash/Nagad/OTP SMS or shortened phishing URL and taps **Check**.
3. System redacts any embedded OTP/PIN patterns, runs 4-verdict fusion, and returns one of `Safe`, `Suspicious`, `High Risk`, or `Insufficient Evidence` with plain-Bangla reasoning and *"What to do next"* steps.
4. **Acceptance:** Response renders cleanly on 360px mobile viewport; no login required; no raw OTP stored in DB logs.

### Flow 2: Citizen Scam Report Submission
1. User clicks **Report Scam** (from verdict card or navigation).
2. User selects scam type, enters indicator/context, and submits.
3. Rate limiter validates request quota; server hashes/redacts sensitive fields and stores report in `pending` state.
4. **Acceptance:** User receives confirmation reference; report appears in Admin Moderation Queue without immediately altering public verdicts.

### Flow 3: Moderator Triage & Threat-Intel Promotion
1. Authenticated moderator signs in via Better Auth and opens `/admin`.
2. Moderator reviews pending report, verifies evidence, and marks it **Verified** (promoting indicator to threat-intel) or **Rejected**.
3. **Acceptance:** Subsequent checks for that indicator reflect the updated threat-intel signal; audit log records moderator action and timestamp.

### Flow 4: Registered User Safety Dashboard
1. User registers/signs in via Better Auth and opens dashboard.
2. User views past checks, submitted report statuses, and Bangla awareness guides.
3. **Acceptance:** Session persists across reload; user cannot access other users' records or `/admin` routes.

### Flow 5: Android Share-to-Check Flow (`android-app/`)
1. User receives a suspicious SMS/WhatsApp message on Android.
2. User taps **Share -> SAJAG**.
3. SAJAG Android app opens pre-populated with shared text, submits check to staging API, and renders the 4-verdict Bangla result card.
4. **Acceptance:** Verified on physical Android device using EAS preview `.apk`.

# SAJAG (সজাগ) — Jobs-to-be-Done & User Journey Maps

**Date:** 2026-12-06  
**Status:** Provisional (Pending Field Validation)

---

## 1. Jobs-to-be-Done (JTBD) Analysis

| ID | JTBD Statement | Trigger & Motivation | Current Workaround & Pain Points | SAJAG Opportunity | Importance | Evidence |
| :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| **JTBD-1** | *When* I receive an urgent SMS/message about my bKash/Nagad/bank account, *I want to* check if it shows fraud signs before replying, *so I can* protect my money and PIN/OTP. | Urgent suspension/KYC/wrong-send message; fear of loss | Guesswork or calling a friend; >91% unrecovered if fooled | Instant Bangla/Banglish MFS pattern check + clear "Never share OTP" guidance | **Critical** | Strong (`EVD-002`) |
| **JTBD-2** | *When* someone sends an unfamiliar link on SMS, WhatsApp, or Messenger, *I want to* see its warning signs before clicking, *so I can* avoid phishing or malware. | Friend/stranger/courier link; curiosity vs caution | Clicking blindly or checking Google; misses local BD domains | Isolated URL inspection + plain-language risk indicators | **Critical** | Strong (CID arrests) |
| **JTBD-3** | *When* I see an online job or high-return offer asking for a fee/deposit, *I want to* verify red flags first, *so I can* avoid losing savings. | Job/Telegram task ad; financial hope | Searching Facebook comments; biased/incomplete | Advance-fee & task-scam detector + clear verification checklist | **High** | Strong (CID, CCAF) |
| **JTBD-4** | *When* someone calls claiming to be MFS/bank/govt support, *I want to* verify official procedures, *so I can* avoid social-engineering traps. | Authoritative phone call; panic | Hanging up or complying under pressure | Quick official-rule check + verified helpline directory (`16247`, `16167`, `16236`, `999`) | **High** | Strong (`EVD-002`, CIRT) |
| **JTBD-5** | *When* I encounter a suspected scam, *I want to* report it safely without exposing my identity, *so I can* help warn others. | Post-exposure frustration; desire to protect others | Avoiding police/gov portals (88% non-reporting `EVD-007`) | Privacy-first moderated reporting + optional routing to `scamcheck.gov.bd` / CID | **Medium–High** | Moderate (`EVD-007`) |

---

## 2. User Journey Maps

### Journey 1 — Suspicious MFS Message (Critical MVP Journey)

| Stage | User Action | Thoughts / Questions | Emotions | Risk | Current Workaround | SAJAG Intervention |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Awareness** | Knows digital scams exist | "Will I recognise a fake bKash SMS?" | Mild caution | Low | Word of mouth | Awareness & bookmarking SAJAG |
| **2. Exposure** | Receives SMS: *"Your account is blocked, verify at link / call..."* | "Is my account really blocked?" | Surprise, alarm | Medium | Re-reads SMS | — |
| **3. Suspicion** | Notices odd sender number or Banglish phrasing | "Why is it from a personal number?" | Doubt, anxiety | High | Asks family/colleague | **Intervention:** Opens SAJAG mobile web |
| **4. Verification** | Pastes SMS into SAJAG checker | "Does this look like a real scam?" | Seeking clarity | High | None / slow helpline hold | **Direct:** Shows `Likely scam` + highlights fake sender & OTP lure |
| **5. Decision** | Reads recommended actions | "What should I do right now?" | Relieved, cautious | Medium | Might still call scammer | **Direct:** Advises ignoring SMS & calling official `16247`/`16167` |
| **6. Outcome** | Does not share OTP/PIN or send money | "Glad I checked first." | Safe, confident | Low | — | Loss prevented |
| **7. Reporting** | Submits redacted scam text (optional) | "Can I warn others privately?" | Civic responsibility | Low (if PII redacted) | Rarely reports (`EVD-007`) | **Direct:** Moderated report + link to `scamcheck.gov.bd` |

### Journey 2 — Suspicious Link (SMS / WhatsApp / Messenger)

| Stage | User Action | Thoughts / Questions | Emotions | Risk | Current Workaround | SAJAG Intervention |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Awareness** | Sees friends' accounts get hacked | "I shouldn't click random links." | Cautious | Low | Ignores some links | — |
| **2. Exposure** | Receives shortened/lookalike URL (e.g., `bkash-bonus...` or APK link) | "Did my friend really send this?" | Curiosity / urgency | Medium | Previews link text | — |
| **3. Suspicion** | Domain spelling looks strange | "Is this safe to open?" | Hesitation | High | Asks sender *"Did you send this?"* | **Intervention:** Copies URL without opening |
| **4. Verification** | Pastes URL into SAJAG | "Where does this link actually go?" | Tense | High | Opens in incognito (risky!) | **Direct:** Isolated URL check flags lookalike domain / APK risk |
| **5. Decision** | Chooses not to click | "Good thing I didn't tap it." | Relieved | Low | — | Warns sender via separate channel |
| **6. Outcome** | Device & MFS accounts remain uncompromised | — | Secure | Low | — | — |
| **7. Reporting** | Reports malicious URL | "Should I report this?" | Proactive | Low | Ignores | **Direct:** Logs for moderation & threat intel |

### Journey 3 — Fake Job or Financial Opportunity

| Stage | User Action | Thoughts / Questions | Emotions | Risk | Current Workaround | SAJAG Intervention |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Awareness** | Actively hunting for income/jobs | "I need a side income." | Hopeful | Low | Browses FB/Telegram | — |
| **2. Exposure** | Sees ad for easy daily income; receives small test payout | "They actually paid 200 Tk!" | Excited | Medium | Trusts initial payout | — |
| **3. Suspicion** | Asked to deposit 5,000 Tk to "unlock VIP tasks" | "Why do I have to pay to work?" | Conflicted | Critical | Asks in FB comments | **Intervention:** Pastes offer/chat into SAJAG |
| **4. Verification** | Submits message & portal URL | "Is this a known task scam?" | Anxious | Critical | Google search | **Direct:** Flags advance-fee / task-scam pattern (`Likely scam`) |
| **5. Decision** | Refuses deposit & blocks group | "I nearly lost my savings." | Relieved | Low | — | Advises never paying registration/unlock fees |
| **6. Outcome** | Savings protected | — | Empowered | Low | — | — |
| **7. Reporting** | Submits portal URL/script | — | Motivated | Low | None | **Direct:** Moderated intel + CID CPC info |

### Journey 4 — Suspicious Customer-Support Contact (Live Call / Chat)

| Stage | User Action | Thoughts / Questions | Emotions | Risk | Current Workaround | SAJAG Intervention |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Awareness** | Uses MFS/banking regularly | — | Neutral | Low | — | — |
| **2. Exposure** | Receives call claiming to be bKash/bank/police | "They know my name!" | Intimidated, rushed | Critical | Listens to caller | — |
| **3. Suspicion** | Caller asks for OTP or "verification transfer" | "Why would bKash need my OTP?" | Panicked, confused | Critical | Hangs up or complies | **Boundary:** SAJAG cannot intercept live calls (requires telco/OS); user must pause |
| **4. Verification** | Puts call on hold / hangs up; checks SAJAG support-impersonation guide | "Does bKash ever ask for OTP?" | Seeking reassurance | High | Calls `16247` (often after loss) | **Direct:** Clear rule: *"Official support NEVER asks for OTP/PIN"* + one-tap official numbers |
| **5. Decision** | Refuses OTP & ends call | — | Calm | Low | — | — |
| **6. Outcome** | Account intact | — | Relieved | Low | — | — |
| **7. Reporting** | Notes caller number; reports to official MFS/BTRC `100` | "How do I report this number?" | Determined | Low | Drops it | **Direct:** Routes to MFS helpline & BTRC `100` *(telco/police handle number blocking)* |

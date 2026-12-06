# SAJAG (সজাগ) — Competitive Benchmark Matrix

**Evidence Labels:**  
`Confirmed available` | `Partially available` | `Not publicly documented` | `Not available based on verified evidence` | `Availability varies by region or platform`

*(Note: Capabilities reflect officially documented public functionality as of 2026-12-06; no private competitor systems were accessed.)*

---

## 1. Feature Comparison Matrix

| Capability | ScamCheck (`scamcheck.gov.bd`) | Truecaller (BD) | Google Ecosystem | MFS / Banks (bKash/Nagad/BB) | Intl Tools (ScamAdviser / Bitdefender) | SAJAG (Proposed MVP) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Message checking** | Confirmed available (text/email) | Confirmed available (Scam Checker / SMS filter) | Availability varies by region or platform (Google Messages AI) | Not available based on verified evidence | Partially available (Bitdefender Scamio) | **Planned MVP** (Bangla/Banglish/EN) |
| **URL checking** | Confirmed available | Confirmed available (Scam Checker) | Confirmed available (Safe Browsing / Chrome) | Not available based on verified evidence | Confirmed available | **Planned MVP** (SSRF-isolated) |
| **Phone-number intelligence** | Not publicly documented | Confirmed available (Caller ID & spam DB) | Partially available (Pixel/Google Phone spam) | Not available based on verified evidence | Not available based on verified evidence | **Deferred** (Horizon 2, verified only) |
| **Screenshot / OCR checking** | Confirmed available (Image OCR) | Not publicly documented | Partially available (Circle to Search / Lens) | Not available based on verified evidence | Partially available (Scamio image) | **Deferred** (`DEC-015`) |
| **Bangla support** | Confirmed available | Partially available (UI localisation) | Partially available (browser/OS) | Confirmed available | Not available based on verified evidence | **Planned MVP** (Primary) |
| **Banglish support** | Not publicly documented | Not publicly documented | Not publicly documented | Not available based on verified evidence | Not available based on verified evidence | **Planned MVP** (Core focus) |
| **Local scam context** | Confirmed available (BD categories) | Partially available (global/regional spam) | Partially available (global phishing) | Confirmed available (MFS alerts) | Not available based on verified evidence | **Planned MVP** (MFS/job/BD lures) |
| **Scam reporting** | Confirmed available | Confirmed available (number spam tag) | Confirmed available (Safe Browsing report) | Confirmed available (post-loss `16247`/`16167`) | Confirmed available (ScamAdviser reviews) | **Planned MVP** (PII-redacted, moderated) |
| **Indicator verification** | Not publicly documented | Partially available (automated + crowd) | Confirmed available (automated + review) | Confirmed available (internal fraud/BFIU) | Partially available (automated heuristics) | **Planned MVP** (4-tier status + human mod) |
| **Explanation of verdict** | Partially available (AI assessment) | Partially available (spam label/score) | Partially available (generic phishing warning) | Not available based on verified evidence | Partially available (domain trust factors) | **Planned MVP** (Plain-language + limits) |
| **Recommended next actions** | Confirmed available (`999`, bank, 2FA) | Partially available (block/report) | Partially available (back to safety) | Confirmed available (freeze account, `16247`) | Partially available | **Planned MVP** (Action cards + official routing) |
| **Awareness resources** | Confirmed available | Partially available | Confirmed available | Confirmed available | Confirmed available | **Planned MVP** (Lightweight) |
| **Institutional integration** | Confirmed available (ICT Div/CIRT/NCSA) | Partially available (enterprise/telco) | Confirmed available (Web Risk commercial API) | Confirmed available (BFIU/police) | Partially available | **Deferred** (Horizon 3) |
| **Public API** | Not publicly documented | Not available based on verified evidence | Confirmed available (Safe Browsing non-comm / Web Risk comm) | Not available based on verified evidence | Partially available (enterprise) | **Deferred** (Horizon 3) |
| **Privacy transparency** | Not publicly documented | Partially available (privacy policy; phonebook concerns) | Confirmed available (on-device Messages processing) | Confirmed available (BB/BFIU rules) | Confirmed available | **Planned MVP** (No raw retention default) |

---

## 2. Provisional Consumer UX Benchmark Scorecard (1–5 Scale)

*Methodology:* Scored `1` (Poor) to `5` (Strong) strictly on **documented consumer workflow characteristics** (ease of access, steps to check, mobile/Bangla clarity, explanation quality, privacy). Features without public evidence are marked **N/A** rather than guessed.

| Dimension | ScamCheck | Truecaller (BD) | Google Safe Browsing / Messages | MFS Helplines |
| :--- | :---: | :---: | :---: | :---: |
| **Ease of Access (No Install/Login)** | 4 (Web portal) | 3 (App install for full ID; web checker exists) | 5 (Built into Chrome/Android) | 3 (Phone queue / post-loss) |
| **Local BD & MFS Context** | 4 (Officially documented) | 3 (Crowdsourced numbers) | 2 (Global URLs; weak on local SMS) | 5 (Domain experts, reactive) |
| **Banglish & Explanation Clarity** | N/A *(Unverified)* | 2 (Generic spam tag) | 2 (Generic warning) | 4 (Human agent, post-loss) |
| **Privacy Friction for Victims** | 3 (Govt portal; 88% non-reporting context) | 2 (Requires contacts/data permissions in app) | 4 (On-device Messages check) | 4 (Regulated banking channel) |

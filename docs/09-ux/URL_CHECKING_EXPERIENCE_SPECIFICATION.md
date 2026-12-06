# SAJAG — URL Checking Experience Specification

| Field | Value |
| --- | --- |
| **Document ID** | `UX-07` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |
| **PRD Mapping** | `FR-03`, `FR-05` |

---

## 1. Purpose

URLs in Bangladesh scams frequently use URL shorteners (`bit.ly`, `tinyurl.com`), free/cheap TLDs (`.xyz`, `.top`, `.click`), typosquatted MFS/bank domains (`bkash-reward[.]xyz`), or IP/HTTP links. The URL checker must make technical domain risks understandable to non-technical users.

---

## 2. Input Handling & Normalisation UX

- **Protocol Tolerance:** Users often copy links without `https://` (e.g., `bkash-bonus.xyz/claim`). Client/server normalises safely without forcing manual `https://` typing.
- **Defanged / Messy Links:** Handles accidental trailing punctuation, spaces, or `hxxps://` inputs cleanly.
- **Safety Rule:** SAJAG **never** renders a submitted suspicious URL as a clickable live `<a>` hyperlink in the result card! Domains are displayed in **defanged/non-clickable monospace text** (e.g., `bkash-verify[.]xyz`) so users cannot accidentally tap it.

---

## 3. URL Evidence Breakdown (User-Facing)

When a URL is analysed, the Verdict Card includes a compact **"লিংক বিশ্লেষণ (Link Details)"** section:
1. **Checked Domain:** Defanged display (`example[.]xyz`).
2. **Redirect Destination (if shortened):** *"এই সংক্ষিপ্ত লিংকটি আপনাকে [destination[.]com] সাইটে নিয়ে যায়।"*
3. **Plain-Language Domain Signals (only when observed):**
   - Lookalike / Brand impersonation (e.g., *"এটি বিকাশ-এর আসল ওয়েবসাইট (bkash.com) নয়, বরং এর মতো দেখতে একটি ভুয়া ডোমেইন।"*)
   - Newly registered or low-reputation domain
   - Unencrypted `http://` connection asking for details
   - Known phishing / threat-intel match
4. **What To Do:** Explicit reminder to visit official apps or type known official domains directly rather than tapping links from SMS/WhatsApp.

---

## 4. Invalid / Unreachable URL States

- **Private / Local IPs (`localhost`, `192.168.x.x`):** Blocked safely with neutral message: *"এই ঠিকানাটি ইন্টারনেটের পাবলিক ওয়েবসাইট নয়, তাই যাচাই করা সম্ভব নয়।"*
- **Non-URL Text in URL Tab:** Friendly prompt with 1-tap button: *"এটি কোনো ওয়েব লিংক মনে হচ্ছে না। মেসেজ হিসেবে চেক করতে চান?"* → switches to Message tab keeping the text intact.

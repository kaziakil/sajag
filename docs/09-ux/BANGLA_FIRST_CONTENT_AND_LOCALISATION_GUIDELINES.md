# SAJAG — Bangla-First Content & Localisation Guidelines

| Field | Value |
| --- | --- |
| **Document ID** | `UX-12` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |
| **Alignment** | [TYPOGRAPHY_AND_LANGUAGE_FOUNDATION.md](file:///Users/kazi/Projects/SAJAG/docs/05-brand-and-design/TYPOGRAPHY_AND_LANGUAGE_FOUNDATION.md) |

---

## 1. Language Architecture

- **Default UI Locale:** `bn` (Bangladeshi Bangla) on first load.
- **Secondary UI Locale:** `en` (Clear International/Bangladeshi English) via instant header toggle.
- **Input Tolerance:** Regardless of UI locale (`bn` or `en`), the check engine accepts Bangla, Banglish, English, and mixed-script text identically.

---

## 2. Bangla Copywriting Standards

1. **Natural Everyday Register:** Write as a helpful, calm Bangladeshi friend or consumer advisor—avoid stiff *sadhu* forms or overly Sanskritised bureaucratic terms.
2. **Keep Familiar Loanwords Natural:** Words like `OTP`, `PIN`, `bKash`, `Nagad`, `SMS`, `WhatsApp`, `লিংক (link)` are universally understood in Bangladesh. Use Bangla script with natural phrasing: e.g., *"আপনার OTP বা PIN কাউকে দেবেন না"* rather than forced translations of "One-Time Password".
3. **Typography Rules:**
   - Primary Bangla font: `Noto Sans Bengali` (`>= 16px` body, `line-height: 1.65`).
   - Latin/UI font: `Inter`; Defanged URLs/codes: `Geist Mono`.
   - Never use `italic` on Bangla text (degrades legibility of *juktakkhor* conjuncts).
   - Never truncate Bangla headings mid-word without safe wrapping.
4. **Tone Check:**
   - **Yes:** *"এই মেসেজে তাড়াহুড়ো ও ভয় দেখানোর লক্ষণ আছে। টাকা পাঠানোর আগে যাচাই করুন।"*
   - **No:** *"সতর্কীকরণ! এটি একটি মারাত্মক সাইবার আক্রমণ!"*

---

## 3. Bilingual Key Glossary (Canonical UI Labels)

| Concept | Bangla (`bn`) | English (`en`) |
| --- | --- | --- |
| Primary CTA | যাচাই করুন | Check Now |
| Message Tab | মেসেজ চেক করুন | Check Message |
| Link Tab | লিংক / URL চেক করুন | Check Link |
| Paste Button | পেস্ট করুন | Paste |
| Clear Button | মুছুন | Clear |
| Verdict: Likely scam | প্রতারণার উচ্চ ঝুঁকি | Likely scam |
| Verdict: Suspicious | সন্দেহজনক | Suspicious |
| Verdict: No red flags | কোনো ঝুঁকির চিহ্ন পাওয়া যায়নি | No red flags found |
| Verdict: Can't tell | নিশ্চিত হওয়া যায়নি | Can't tell |
| Report CTA | রিপোর্ট করুন | Report a scam |
| Awareness Nav | সচেতনতা | Scam Guides |

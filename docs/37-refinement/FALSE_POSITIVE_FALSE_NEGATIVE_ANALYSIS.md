# False-Positive and False-Negative Analysis

## 1. False-Positive Review
Zero false positives observed on legitimate bank statement notices, utility bill receipts, university library reminders, parcel updates, and `bangladesh.gov.bd` / `bb.org.bd` URLs.

## 2. False-Negative & Edge-Case Review
- **Observed Gap (Fixed in Prompt 42):** Android Bangla secret-token warning missed `পিন` due to ASCII `\b` regex boundaries (`DEF-QA-002`); fixed and verified by regression test.
- **Remaining Risk:** Novel informal Banglish phrasing and unseen lookalike domains require real-world Phase B feedback before tuning thresholds.

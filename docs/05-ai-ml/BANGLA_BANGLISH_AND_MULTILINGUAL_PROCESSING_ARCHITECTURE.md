# SAJAG (সজাগ) — Bangla, Banglish & Multilingual Processing Architecture

**Date:** 2026-12-06

---

## 1. Script & Language Challenges
- **Bangla Unicode:** Normalise to `NFC` to unify decomposed vowel signs and `ZWJ`/`ZWNJ` variations without stripping legitimate conjuncts (যুক্তবর্ণ).
- **Banglish (Romanised Bangla):** Lacks standard spelling (`bikash`/`bkash`/`bkas`, `taka`/`tk`, `bondho`/`bndho`). Exact keyword lists fail unless paired with **phonetic/variant normalisation dictionaries** and **character n-grams (3–5 chars)**.
- **Code-Mixed Input:** Example: *"আপনার bKash account বন্ধ হয়ে যাবে, এখনই PIN দিন"* — preserve both Bengali and Latin tokens rather than stripping non-ASCII or non-Bengali characters.

## 2. Language Identification Limitations
- Short SMS (<30 chars) and code-mixed texts have high language-ID error rates. Therefore, deterministic rules and character n-gram features run **across** `bn`, `banglish`, and `en` without gating strictly on language-ID confidence; unsupported scripts (e.g., non-Latin/non-Bengali) route to `Can't tell`.

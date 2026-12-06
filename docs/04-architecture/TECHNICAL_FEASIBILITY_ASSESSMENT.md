# SAJAG (সজাগ) — Technical & AI Feasibility Assessment

**Date:** 2026-12-06  
**Status:** Technical Architecture Assessment (No production detection implementation yet)

---

## 1. Executive Feasibility Summary

SAJAG's core detection vision is **technically feasible** for a phased MVP if built around a **hybrid, evidence-first architecture**:
1. **Deterministic rules + verified BD allowlists/threat intel** for immediate Stage 4/5 MVP feasibility.
2. **Lightweight traditional ML (TF-IDF + character/word n-grams + Logistic Regression / Linear SVM)** in Python/scikit-learn once consented real-world Banglish/legitimate data reaches development sufficiency.
3. **Transformer models (`XLM-RoBERTa-base`, `IndicBERTv2`, or non-commercial R&D `BanglaBERT`)** only *after* lightweight baselines are measured and real-world data justifies the inference cost.
4. **No LLM-driven verdicts:** LLMs must never independently decide verdicts or invent evidence.

---

## 2. Language Feasibility Summary

- **Standard Bangla & English:** High feasibility for deterministic rules and baseline ML; strong Unicode normalisation (`NFC`) required.
- **Banglish (Romanised Bangla) & Code-Mixed:** Moderate feasibility. Spelling inconsistency (*"bkash/bikash/bikas"*, *"taka/tk"*) hurts exact keyword matching and standard Bangla tokenisers. **Character n-grams (3–5 chars)** + **phonetic/transliteration normalisation rules** are essential before heavy transformers.

---

## 3. Scope Decisions (MVP vs. Deferred)

- **In-Scope MVP:** Message-based scam detection (MFS, OTP/PIN, job/task, investment, delivery, govt impersonation) + **reputation-first static URL analysis** (with optional SSRF-isolated metadata fetch only if approved in Stage 3).
- **Deferred (Horizon 2+):** Phone-number reputation checking (spoofing, SIM recycling, defamation risk) and Screenshot OCR (`scamcheck.gov.bd` already provides OCR; high PII-leak risk).
- **Out of Scope (MVP):** Live voice/call interception (requires OS/telco-level integration).

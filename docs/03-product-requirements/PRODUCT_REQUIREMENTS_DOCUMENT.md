# SAJAG (সজাগ) — Product Requirements Document (PRD)

**Version:** 1.0 (Draft for Gate G1 Review)  
**Date:** 2026-12-06  
**Status:** Proposed — Pending Project Owner Approval

---

## 1. Executive Summary & Core Promise

**SAJAG (সজাগ)** is a Bangladesh-focused, Bangla-first digital scam detection, verification, awareness, and threat-intelligence platform.  
**Core Promise:** *"Before you send money or share a code, check it here."*

This PRD consolidates Stage 2 research (Prompts 04–11) into a focused **Horizon 1 Consumer MVP** built as a responsive Next.js web/PWA application on Vercel.

---

## 2. Research Consolidation & Reconciled Tensions

- **Problem Validation (`EVD-001`–`007`):** MFS transactions reached Tk 21.83T in 2025, yet >91% of tracked stolen MFS funds remain unrecovered and ~88% of sampled victims avoid formal reporting.
- **Ecosystem Positioning (`scamcheck.gov.bd`):** SAJAG complements—rather than duplicates—the government's ScamCheck portal by focusing on fast, zero-login **Bangla/Banglish MFS pre-action checking**, **explainable 4-verdict transparency**, and **one-tap routing** to official freeze/reporting channels (`16247`, `16167`, `16236`, `999`, `scamcheck.gov.bd`).
- **Reconciled Scope Tension (`DEC-015` vs. Threat-Intel Directory):** `DEC-015` deferred Screenshot OCR and Public Phone-Number Directories due to PII/defamation risks (`LPS-03`) and `scamcheck.gov.bd` overlap. This PRD keeps **OCR and Phone Directories deferred**, while scoping any MVP Threat-Intelligence Directory strictly to **human-verified scam patterns and verified phishing domains** (never unverified phone numbers or individual identities), surfaced in `PRD_DECISION_BRIEF.md` for final owner confirmation.

---

## 3. Target Users (Summary)

- **Primary MVP Segment:** Regular MFS & Digital Banking Users + Digitally Active Young Adults (18–30) (`Segments B & A`).
- **Secondary MVP Segments:** Job & Opportunity Seekers (`Segment C`), F-Commerce / Small Online Sellers (`Segment D`), and Family Digital Helpers (`Segment E` subset).
- **Deferred:** Underserved / very-low-literacy users needing non-web voice/IVR (`Segment F`).
- **Future Institutional Users (Horizon 2/3):** Banks, MFS providers, telecom operators, cybersecurity teams, and government agencies (`PER-I1`).

---

## 4. Document Map (Complete PRD Suite)

| Area | Authoritative Document |
| :--- | :--- |
| Vision & Principles | [PRODUCT_VISION_AND_STRATEGY.md](PRODUCT_VISION_AND_STRATEGY.md) |
| Scope & Exclusions | [PRODUCT_SCOPE_AND_RELEASE_BOUNDARIES.md](PRODUCT_SCOPE_AND_RELEASE_BOUNDARIES.md) |
| User Journeys (6 Flows) | [USER_JOURNEYS_AND_PRODUCT_WORKFLOWS.md](USER_JOURNEYS_AND_PRODUCT_WORKFLOWS.md) |
| Functional Requirements | [FUNCTIONAL_REQUIREMENTS_CATALOGUE.md](FUNCTIONAL_REQUIREMENTS_CATALOGUE.md) |
| Non-Functional Requirements | [NON_FUNCTIONAL_REQUIREMENTS.md](NON_FUNCTIONAL_REQUIREMENTS.md) |
| UX & Interface | [UX_AND_INTERFACE_REQUIREMENTS.md](UX_AND_INTERFACE_REQUIREMENTS.md) |
| Product Data & APIs | [PRODUCT_DATA_AND_INFORMATION_REQUIREMENTS.md](PRODUCT_DATA_AND_INFORMATION_REQUIREMENTS.md), [API_AND_INTEGRATION_REQUIREMENTS.md](API_AND_INTEGRATION_REQUIREMENTS.md) |
| Auth & Backlog | [USER_ACCOUNT_AND_AUTHENTICATION_DECISION.md](USER_ACCOUNT_AND_AUTHENTICATION_DECISION.md), [FEATURE_PRIORITISATION_BACKLOG.md](FEATURE_PRIORITISATION_BACKLOG.md) |
| Analytics, Release & RTM | [PRODUCT_METRICS_AND_ANALYTICS_SPECIFICATION.md](PRODUCT_METRICS_AND_ANALYTICS_SPECIFICATION.md), [MVP_RELEASE_PLAN.md](MVP_RELEASE_PLAN.md), [REQUIREMENTS_TRACEABILITY_MATRIX.md](REQUIREMENTS_TRACEABILITY_MATRIX.md) |
| Gate G1 Decisions | [PRD_DECISION_BRIEF.md](PRD_DECISION_BRIEF.md) |

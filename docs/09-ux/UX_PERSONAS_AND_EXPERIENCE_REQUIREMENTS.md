# SAJAG — UX Personas & Experience Requirements

| Field | Value |
| --- | --- |
| **Document ID** | `UX-02` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |
| **Source Personas** | `PER-P1`–`PER-P3` (Primary), `PER-S1`–`PER-S2` (Secondary), `PER-I1` (Internal/Moderator) |

---

## 1. Purpose

This document translates SAJAG's research personas into concrete UX design requirements, device/connectivity constraints, literacy considerations, and primary task flows.

---

## 2. Primary Personas (MVP Focus)

### 2.1 `PER-P1` — Mobile-First MFS User (Segment B)
- **Representative Profile:** Salma (28), garment supervisor / small-shop owner in Gazipur; uses Android (`360px` viewport, 2–3 GB RAM) on 4G/3G data; uses bKash/Nagad daily, WhatsApp, and Facebook.
- **Language & Literacy:** Comfortable in everyday spoken/written Bangla; reads short English brand names (`bKash`, `OTP`, `PIN`) but struggles with English cybersecurity paragraphs.
- **Trigger Context:** Receives an urgent SMS or WhatsApp message claiming *"আপনার বিকাশ একাউন্ট সাসপেন্ড হবে"* with a short link or phone number, often while busy at work.
- **Core UX Needs:**
  1. Immediate paste-and-check box above the fold with zero sign-up.
  2. One-tap **Paste** button so she does not struggle with long-press selection.
  3. Clear Bangla verdict banner + short, actionable **"এখন কী করবেন"** steps.
  4. Reassurance that her pasted message is not publicly posted.

### 2.2 `PER-P2` — Family Digital Gatekeeper / Urban Professional (Segment A)
- **Representative Profile:** Tanvir (34), private-sector employee in Dhaka; bilingual (Bangla + English); often asked by parents or relatives *"এই মেসেজটা কি আসল?"*
- **Trigger Context:** Parent forwards a suspicious job/lottery/bank message on WhatsApp; Tanvir checks it on mobile or desktop and wants to send a clear answer back.
- **Core UX Needs:**
  1. Fast switching between Bangla (`bn`) and English (`en`) UI.
  2. Support for Banglish and code-mixed inputs (e.g., *"Apnar bKash account block hoye jabe, link e click korun"*).
  3. Shareable summary / copyable plain-language advice to send to his parents without leaking personal details.
  4. Ability to submit a scam report after verifying a real phishing attempt.

### 2.3 `PER-P3` — Young Online Shopper / Job Seeker (Segment B/A)
- **Representative Profile:** Rafi (22), university student in Rajshahi; active on Facebook Marketplace, Messenger, Telegram, and job portals.
- **Trigger Context:** Sees a too-good-to-be-true gadget price, part-time task scam, or fake courier/customs payment link.
- **Core UX Needs:**
  1. Dedicated URL checker that inspects shortened URLs, lookalike domains, and suspicious payment/credential paths.
  2. Clear explanation of lookalike domains (e.g., `bkash-verify-bd[.]xyz` vs official `bkash.com`).
  3. Quick access to common scam pattern guides to recognise repeat tactics.

---

## 3. Secondary & Internal Personas

### 3.1 `PER-S1` — Older / Low-Digital-Literacy User
- **Context:** May struggle with small text, complex tabs, or multi-step forms; relies on large tap targets and clear visual hierarchy.
- **UX Requirements:** Minimum `16px` Bangla body text (`1.65` line height), high contrast (`≥ 4.5:1`), unambiguous primary CTA buttons, gentle privacy reminder, and simple 3-step numbered advice.

### 3.2 `PER-S2` — Micro-Merchant / MFS Agent
- **Context:** Sees repeated fraudulent payment screenshots, fake reversal SMS, and impersonation calls at the shop counter.
- **UX Requirements:** Fast repeat checking ("Check another"), quick scam reporting flow with optional category selection, and awareness checklists for common agent scams.

### 3.3 `PER-I1` — Internal Threat-Intelligence Moderator
- **Context:** Authenticated SAJAG analyst reviewing flagged user reports, confirming IOCs, and managing false positives.
- **UX Requirements:** Clean, keyboard-friendly desktop moderation queue with PII-redacted previews, audit-logged approve/reject/escalate actions, and zero risk of exposing raw reporter metadata.

---

## 4. Persona-to-Experience Requirement Matrix

| Requirement | `PER-P1` | `PER-P2` | `PER-P3` | `PER-S1` | `PER-S2` | `PER-I1` |
| --- | :---: | :---: | :---: | :---: | :---: | :---: |
| Anonymous check without login | **Must** | **Must** | **Must** | **Must** | **Must** | N/A |
| Bangla default UI + `en` toggle | **Must** | **Must** | **Must** | **Must** | **Must** | Optional (`en`/`bn`) |
| Banglish & mixed-script input | **Must** | **Must** | **Must** | Helpful | **Must** | **Must** (review) |
| One-tap Paste + Clear input | **Must** | Helpful | **Must** | **Must** | **Must** | N/A |
| Dedicated URL mode / auto-detect | Helpful | **Must** | **Must** | Helpful | Helpful | **Must** |
| Actionable 3-step guidance | **Must** | **Must** | **Must** | **Must** | **Must** | N/A |
| Low-friction scam report | Helpful | **Must** | **Must** | Optional | **Must** | Source queue |
| Authenticated RBAC queue | N/A | N/A | N/A | N/A | N/A | **Must** |

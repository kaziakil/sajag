# SAJAG (সজাগ) — Target User Segmentation & Prioritisation

**Date:** 2026-12-06  
**Status:** Desk-Research Synthesis (Provisional — Pending Field Validation)  
**Evidence Base:** `EVD-001`–`EVD-009` ([EVIDENCE_AND_STATISTICS_REGISTER.md](EVIDENCE_AND_STATISTICS_REGISTER.md))

---

## 1. Segment Evaluation Framework

Each segment is scored `1` (Low) to `5` (High) across 8 dimensions (maximum score: `40`). Scores grounded in Prompt 04 evidence are tagged **[E]**; scores relying on provisional assumptions are tagged **[A]**.

| Segment | Severity | Exposure | Unmet Need | Reachability | Product Fit (MVP) | Adoption Likelihood | Trust Feasibility | Accessibility | Total (/40) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **B. MFS & Digital Banking Users** | 5 [E] | 5 [E] | 4 [E] | 4 [A] | 5 [E] | 4 [A] | 4 [A] | 4 [A] | **35** |
| **A. Students & Young Adults (18–30)** | 4 [E] | 5 [E] | 4 [E] | 5 [A] | 4 [E] | 4 [A] | 4 [A] | 5 [E] | **35** |
| **C. Job & Opportunity Seekers** | 5 [E] | 4 [E] | 4 [E] | 4 [A] | 4 [E] | 5 [A] | 4 [A] | 4 [A] | **34** |
| **D. Small Business / F-Commerce Sellers** | 4 [A] | 4 [A] | 4 [A] | 4 [A] | 3 [A] | 4 [A] | 4 [A] | 4 [A] | **31** |
| **E. General Consumers & Family Helpers** | 3 [A] | 3 [A] | 3 [A] | 3 [A] | 4 [A] | 3 [A] | 4 [A] | 3 [A] | **26** |
| **F. Underserved / Low-Literacy Communities** | 5 [E] | 4 [A] | 5 [E] | 2 [A] | 2 [A] | 2 [A] | 3 [A] | 2 [A] | **25** |

---

## 2. Prioritisation Decisions

### Primary Target Segment (MVP): **Regular MFS & Digital Banking Users (with Initial Focus on Digitally Active 18–30 Users — Segments B & A Overlap)**
- **Rationale:** MFS fraud causes >91% unrecovered losses (`EVD-002`), and 78.78% of sampled cybercrime victims are aged 18–30 (`EVD-006`)—a group with smartphone/web access and high exposure to MFS impersonation, phishing links, and account-takeover lures.
- **Fit with Web MVP:** They can copy-paste SMS, WhatsApp/Messenger text, or URLs into a mobile-first web checker without requiring voice/IVR or offline USSD infrastructure.

### Secondary Segments (MVP-Adjacent)
1. **Job Seekers & Online Opportunity Seekers (Segment C):** High urgency and clear advance-fee/Telegram-task scam patterns (`EVD-004`, CID arrests) that text/URL checking can flag well.
2. **Small Business Owners / F-Commerce Sellers (Segment D):** Frequent exposure to fake payment SMS and suspicious buyer links; serves as a natural multiplier if verified in interviews.
3. **Family Digital Helpers (Segment E subset):** Tech-literate relatives checking suspicious messages forwarded by parents/elders.

### Deferred Segments (Horizon 2/3)
- **Underserved / Very-Low-Digital-Literacy Communities (Segment F):** High vulnerability, **but** a text-based web app creates severe literacy and connectivity barriers (`Accessibility: 2`). Serving them safely requires voice/audio Bangla guidance, community-assisted channels, or telco/USSD partnerships in later horizons.

### Evidence That Would Change This Recommendation
- If field interviews (`HYP-001`) show MFS users rarely pause to open a web browser during live calls, whereas **Job Seekers** or **F-Commerce Sellers** actively paste offers/links before paying, **Segment C or D** should become the primary MVP entry point.

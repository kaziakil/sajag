# SAJAG (সজাগ) — Architecture Decision Brief (Gate G1)

**Date:** 2026-12-06  
**Prepared For:** Project Owner  
**Recommendation:** **CONDITIONAL GO**

---

## 1. Architecture Summary

SAJAG's architecture is a **lean, Vercel-native modular monolith** (`Next.js App Router` + `TypeScript` + `Neon PostgreSQL` + `Upstash Redis`) with strict privacy-by-design (`in-memory OTP/PIN redaction`, `no-store`, `zero raw retention`), deterministic Stage A rules + template explanations, and reputation-first static URL analysis—keeping Stage B Python ML and live URL fetching cleanly isolated outside Vercel until data and SSRF controls justify them.

## 2. Unresolved Decisions Requiring Owner Approval

1. **Approve ADRs (`ADR-005`, `ADR-006`, `ADR-008`, `ADR-009`):** Confirm anonymous-first consumer auth + Better Auth admin MFA, Stage A rules-first detection, sync+Cron processing, and reputation-first static URL checks for MVP.
2. **Execute Compatibility Spikes (`ST02-PH01-WP04`):** Verify **Better Auth + Drizzle + Neon + MFA (`DEC-006`)** and select **Vercel + Neon region (`DEC-011`, `sin1` vs `bom1`)** before writing Drizzle schemas.
3. **Provisioning (`DEC-012`):** Confirm GitHub remote (`kaziakil/SAJAG`) and Vercel project setup for Dev/Preview.

**Recommendation:** **CONDITIONAL GO** to proceed to **Drizzle Database Schema Design & Stage 4 Brand/UX Prototype (`Gate G2`)** upon resolving `DEC-006`, `DEC-011`, and `DEC-012`.

# SAJAG (সজাগ) — Verdict & Results Prototype

| Field | Value |
| --- | --- |
| **Document ID** | `PROTO-06` |
| **Component** | `src/components/results/verdict-card.tsx` |

---

## Implemented 4-Verdict Experience

- **Distinct Visual Treatments:** `likely_scam` (`ShieldAlert`, `#991B1B`/`#FEF2F2`), `suspicious` (`AlertTriangle`, `#92400E`/`#FFFBEB`), `no_red_flags_found` (`Info`, `#0F766E`/`#F0FDFA` + warning alert that it is **not** `"100% safe"`), and `cant_tell` (`HelpCircle`, `#334155`/`#F1F5F9` dashed border).
- **Evidence Provenance & Disclosure:** Each bullet tags `Verified Threat Indicator`, `Automated Pattern Signal`, or `Unverified Report`. Technical metadata (`analysis_id`, `model_version`, `timestamp`) sits inside an optional `<details>` element.
- **Actions:** `Report this scam` (pre-fills URL into `/report`), `Copy safety summary`, `Read scam guide`, and `Check another`.
- **Feedback (`FDB-001`):** Inline decision-helpfulness buttons + `Result seems wrong / unclear` modal (`Dialog`) with simulated submission confirmation.

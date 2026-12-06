# 19 — Sprint 7 Handover Checklist

**Work Package:** `ST06-PH20-WP01`

| # | Deliverable / Area | Classification | Evidence |
|---|---|---|---|
| 1 | Rule-engine baseline audit | **Completed and verified** | `01-RULE-ENGINE-BASELINE-AUDIT.md` |
| 2 | Message & URL detection rules (`rules-message.ts`, `rules-url.ts`) | **Completed and verified** | `src/server/detection/`, `rule-engine.test.ts` |
| 3 | Bangla, Banglish & English signal matching (`signals.ts`) | **Completed and verified** | `src/server/detection/signals.ts` |
| 4 | Evidence generation, deduplication & aggregation (`aggregator.ts`) | **Completed and verified** | `src/server/detection/aggregator.ts` |
| 5 | Governance-controlled rule registry (`registry.ts`) | **Completed and verified** | RBAC-gated `setRuleActivation()` + audit trail |
| 6 | Synthetic evaluation corpus & automated tests (`corpus.ts`) | **Completed and verified** | `35/35` files, `120/120` tests pass |
| 7 | Real-world pilot calibration (`EX-06`) | **Blocked on `DEC-012`** | Pending live staging deployment |

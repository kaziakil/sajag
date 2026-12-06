# Pilot Evidence Inventory — SAJAG (Sprint 21)

| Evidence Source | Location | Data Type | Consent / Privacy Status | Completeness & Limitations |
| :--- | :--- | :--- | :--- | :--- |
| Phase A Synthetic Benchmark | `tests/unit/pilot-benchmark.test.ts` | **Synthetic** (10 scenarios) | Synthetic; zero PII | Verified `2/2` tests; **not real user traffic** |
| Independent Holdout Benchmark | `tests/unit/release-candidate-benchmark.test.ts` | **Synthetic** | Synthetic; zero PII | Verified `1/1` test, zero synthetic FPs; **small sample** |
| Core Detection / Fusion / Verdict Suites | `tests/unit/{preprocessing,rule-engine,ml-pipeline,unified-fusion,verdict-engine}.test.ts` | **Synthetic** | Synthetic | Verified `28/28` tests (`31/31` across 7 files) |
| Real Pilot Participation & Checks | `docs/67-pilot-execution/PILOT_USAGE_METRICS.md` | **Missing (0 records)** | N/A | **Gap:** Blocked pending `DEC-012` + Gate E |
| Real User Feedback / Interviews | `docs/67-pilot-execution/USER_EXPERIENCE_FINDINGS.md` | **Missing (0 records)** | N/A | **Gap:** Blocked pending Stage B activation |
| Live Pilot Incidents & Moderation | `docs/67-pilot-execution/PILOT_INCIDENT_REGISTER.md` | **Missing (0 records)** | N/A | **Gap:** Blocked pending Stage A/B live ops |

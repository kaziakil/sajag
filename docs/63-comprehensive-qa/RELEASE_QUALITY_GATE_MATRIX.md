# Release Quality Gate Matrix (Prompt 72)

| Gate | Status | Evidence / Blocker |
|---|---|---|
| **Gate A — Functional Quality** | **Passed (Local) / Blocked (Live DB)** | `120/120` unit + `5/5` Android + `12/12` E2E pass; live DB/Redis persistence blocked on `DEC-012` (`EX-01`/`EX-02`) |
| **Gate B — Detection Quality** | **Passed (Synthetic) / Pending (Real Pilot)** | Rule/fusion/verdict benchmarks pass on synthetic corpus; real-world calibration blocked on Phase B pilot (`EX-06`) |
| **Gate C — Security & Privacy** | **Passed (Automated) / Blocked (Pentest)** | Security/IDOR/SSRF/RBAC suites pass; external pentest (`EX-05`) pending |
| **Gate D — Reliability & Performance** | **Partially Evaluated** | Failure injection & `next build` pass; live staging load/CWV blocked on `DEC-012` |
| **Gate E — UX & Accessibility** | **Passed (Automated) / Pending (Manual)** | `axe-core` WCAG 2.2 AA & `360x800` mobile pass; manual screen-reader & physical Android QA (`EX-03`) pending |
| **Gate F — Operational Readiness** | **Documented / Pending Staging** | Runbooks & telemetry implemented; live uptime alerts & rollback drill pending `DEC-012` staging |

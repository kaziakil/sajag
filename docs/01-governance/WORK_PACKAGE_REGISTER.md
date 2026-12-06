# SAJAG (সজাগ) — Work Package Register

Central register of all SAJAG work packages using the `ST<Stage>-PH<Phase>-WP<Number>` naming convention.

---

## Standard Statuses

`Not Started` | `Ready` | `In Progress` | `Blocked` | `In Review` | `Changes Requested` | `Completed` | `Deferred` | `Cancelled`

> **Rule:** Never mark a work package `Completed` while critical acceptance criteria remain unsatisfied. Never start a dependent task while its prerequisites are incomplete.

---

## Stage 1 — Project Initiation and Governance

| WP ID | Stage | Phase | Task Name | Objective | Dependencies | Priority | Status | Deliverables | Acceptance Criteria | Owner | Approval Required |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **ST01-PH01-WP01** | Stage 1 | Phase 1 | Environment Inspection & Assessment | Inspect workspace, repo, Git, and tooling before structural changes. | None | Critical | **Completed** | Environment assessment in Prompt 01 report & `PROJECT_STATUS.md` | Workspace, Git, CLI tools, and gaps accurately documented. | AI Agent | No |
| **ST01-PH01-WP02** | Stage 1 | Phase 1 | Documentation Architecture & Core Foundation | Establish `docs/` hierarchy and 8 core foundation docs + Vercel strategy. | `ST01-PH01-WP01` | Critical | **Completed** | `docs/` tree, 8 core docs, `VERCEL_DEPLOYMENT_STRATEGY.md`, `README.md`, `.gitignore` | All required dirs/docs exist, roadmap & stack intact, Git committed (`5c8a284`). | AI Agent | Yes (Stage 1 Review) |
| **ST01-PH02-WP01** | Stage 1 | Phase 2 | Foundation Review | Inspect Prompt 01 outputs and identify gaps/inconsistencies. | `ST01-PH01-WP02` | Critical | **Completed** | `FOUNDATION_REVIEW.md` | All Prompt 01 docs and repo state reviewed honestly. | AI Agent | No |
| **ST01-PH02-WP02** | Stage 1 | Phase 2 | Agent Operating & Governance Protocols | Establish operating protocol, WP register, reporting, change mgmt, DoD, Git workflow, and context handover. | `ST01-PH02-WP01` | Critical | **Completed** | `AGENT_OPERATING_PROTOCOL.md`, `WORK_PACKAGE_REGISTER.md`, `PROGRESS_REPORTING_PROTOCOL.md`, `CHANGE_MANAGEMENT_PROTOCOL.md`, `DEFINITION_OF_DONE.md`, `GIT_AND_RELEASE_WORKFLOW.md`, `PROJECT_CONTEXT_HANDOVER.md` | All governance, QA, Git, and continuity protocols documented and synced with existing records. | AI Agent | Yes (Stage 1 Review) |

---

## Stage 2 — Research and Validation (Pending Stage 1 Approval)

| WP ID | Stage | Phase | Task Name | Objective | Dependencies | Priority | Status | Deliverables | Acceptance Criteria | Owner | Approval Required |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **ST02-PH01-WP01** | Stage 2 | Phase 1 | Bangladesh Scam Taxonomy & Corpus Research | Validate local scam categories and Bangla/Banglish/English patterns. | Stage 1 Approval | Critical | **Not Started** | Validated threat taxonomy v1 & linguistic notes in `docs/02-research-and-validation/` | Taxonomy covers core BD scams with concrete indicator patterns. | AI Agent / Owner | Yes (Gate G0) |
| **ST02-PH01-WP02** | Stage 2 | Phase 1 | User Workflow & Decision Validation | Validate moment-of-decision user journeys and reporting expectations. | Stage 1 Approval | High | **Not Started** | User journey & validation findings | Core check + report flows validated against user needs. | AI Agent / Owner | Yes (Gate G0) |
| **ST02-PH01-WP03** | Stage 2 | Phase 1 | Legal, Regulatory & Privacy Scoping | Scope Bangladesh legal/privacy constraints and counsel review plan. | Stage 1 Approval | Critical | **Not Started** | Legal & privacy scoping brief in `docs/08-security-and-privacy/` | Key legal questions & consent/retention constraints documented for counsel. | Owner / AI Agent | Yes (Gate G0) |
| **ST02-PH01-WP04** | Stage 2 | Phase 1 | Technical Compatibility Spikes | Verify Better Auth + Drizzle + Neon, cloud region latency, and ML/URL-isolation hosting options. | Stage 1 Approval | High | **Not Started** | Compatibility spike report & `DECISION_LOG.md` updates (`DEC-006`, `DEC-008`, `DEC-011`) | Concrete evidence and recommendations for unresolved stack decisions. | AI Agent | Yes (Gate G0) |
| **ST02-PH01-WP05..09** | Stage 2 | Phase 1 | User, Competitor, Stakeholder, Market & Data Research (Prompts 05–09) | Establish user personas/requirements, competitor positioning, stakeholder strategy, market sizing/business model, and data/annotation governance. | `ST02-PH01-WP01..03` | Critical | **Completed** | 34 research, product, architecture & data-governance docs across `docs/02-research-and-validation/`, `03-product-requirements/`, `04-architecture/` | All major claims sourced, unvalidated hypotheses separated, Gate G0 decision briefs ready. | AI Agent | Yes (Gate G0) |
| **ST02-PH01-WP10** | Stage 2/3 | Phase 1 | Technical & AI Feasibility, Pipeline & Evaluation Strategy (Prompt 10) | Evaluate detection scope, rules/ML/transformer/LLM trade-offs, 8-stage pipeline, verdict/reason-code engine, and deployment architecture. | `ST02-PH01-WP09` | Critical | **Completed** | 13 docs in `docs/04-architecture/`, `07-testing-and-quality/`, `03-product-requirements/` | Feasibility, pipeline, SSRF/licensing boundaries, and staged plan documented without premature implementation. | AI Agent | Yes (Gate G0/G1) |
| **ST02-PH01-WP11** | Stage 2/3 | Phase 1 | Legal, Privacy, Security & Digital Trust Assessment (Prompt 11) | Verify BD laws (`Act No. 63 of 2026`, `Act No. 81 of 2026`, BB v1.0), map privacy lifecycle, STRIDE threat model, publication policy & Gates A–D. | `ST02-PH01-WP10` | Critical | **Completed** | 14 docs across `01-governance/`, `02-research-and-validation/`, `03-product-requirements/`, `04-architecture/`, `07-testing-and-quality/` | Statutory titles/dates verified; privacy, STRIDE, anti-defamation & readiness gates documented. | AI Agent | Yes (Gate G0/G1) |
| **ST03-PH01-WP01** | Stage 3 | Phase 1 | Product Requirements Document (PRD) & MVP Scope Lock (Prompt 12) | Consolidate Prompts 01–11 into formal PRD, FR/NFRs, 6 journeys, API/data reqs, auth decision, backlog, analytics, release plan & RTM. | `ST02-PH01-WP11` | Critical | **Completed** | 15 PRD & product-definition docs in `docs/03-product-requirements/` | Traceable, testable requirements, strict 4-verdict consistency, explicit exclusions & Gate G1 decision brief. | AI Agent | Yes (Gate G1) |
| **ST03-PH02-WP01** | Stage 3 | Phase 2 | Complete Functional Specifications, Stories & Backlog (Prompt 13) | Translate PRD into detailed module specs (`A–J`), `BR-*` rules, `US-*`/`AC-*`, state diagrams, `/api/v1/` specs, 15 screens, DoR, RTM & 22-task backlog. | `ST03-PH01-WP01` | Critical | **Completed** | 14 spec & backlog docs across `03-product-requirements/`, `04-architecture/`, `05-brand-and-design/`, `06-development/`, `07-testing-and-quality/` | Zero unapproved scope changes, complete traceability, explicit discrepancy register (`DISC-01/02`). | AI Agent | Yes (Gate G1) |
| **ST03-PH03-WP01** | Stage 3 | Phase 3 | System Architecture, Component Design & ADRs (Prompt 14) | Define 5-layer system architecture, 10 modules, pipelines, DB ER, security trust boundaries, deployment, integrations, 12 ADRs & 12 Mermaid diagrams. | `ST03-PH02-WP01` | Critical | **Completed** | 20 architecture docs in `docs/04-architecture/` | Coherent modular monolith, 12 ADRs, 12 Mermaid diagrams, zero premature implementation. | AI Agent | Yes (Gate G1) |
| **ST03-PH04-WP01** | Stage 3 | Phase 4 | Database Design, Drizzle Schema Spec & Lifecycle (Prompt 15) | Define 14-table normalised schema, classification, retention/deletion, indexing, Redis design, Drizzle spec, migrations & backup plan. | `ST03-PH03-WP01` | Critical | **Completed** | 21 database docs & 8 Mermaid diagrams in `docs/04-architecture/` | Privacy-first schema, zero raw check storage, immutable audit/moderation, zero production migrations run. | AI Agent | Yes (Gate G1) |

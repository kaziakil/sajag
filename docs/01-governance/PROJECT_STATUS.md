# SAJAG (সজাগ) — Project Status Tracker

**Last Updated:** 2026-12-06

---

## Current Position

- **Current Stage:** Stage 2 — Research and Validation (Desk Research Complete; Field Validation & Gate G0 Pending Owner Approval)
- **Active Gate:** **Gate G0 — Research and Validation Approval (CONDITIONAL GO Recommended)**

---

## Work Package Status

### Completed Work Packages
| WP ID | Title | Notes |
| :--- | :--- | :--- |
| **ST01-PH01-WP01..WP02** | Stage 1 Foundation & Governance | `5c8a284` |
| **ST01-PH02-WP01..WP02** | Agent Operating Protocol, DoD & Git Workflow | `2661e94` |
| **ST04-PH01-WP01** | Engineering & Vercel Foundation (Prompt 03) | `7d9ce46` (verified `typecheck`, `lint`, `test`, `build`) |
| **ST02-PH01-WP01..WP03** | Desk Research: Scam Landscape, Ecosystem & Legal Scoping (Prompt 04) | 6 research deliverables in `docs/02-research-and-validation/` (`a9d2032`). |
| **ST02-PH01-WP05** | Target User Research, Personas, JTBD & Requirements Catalogue (Prompt 05) | 6 user-research docs + `USER_REQUIREMENTS_CATALOGUE.md` (`167ed52`). |
| **ST02-PH01-WP06** | Competitor Analysis, Benchmarking & Strategic Positioning (Prompt 06) | 8 competitive-strategy docs (`f96c82a`). |
| **ST02-PH01-WP07** | Stakeholder Mapping, Ecosystem & Partnership Strategy (Prompt 07) | 10 stakeholder/partnership docs (`9a60180`). |
| **ST02-PH01-WP08** | Market Analysis, TAM/SAM/SOM, Business Validation & GTM (Prompt 08) | 9 market, business-model, GTM, and financial docs (`5cd9f3b`). |
| **ST02-PH01-WP09** | Data Availability, Acquisition, Governance & Annotation Framework (Prompt 09) | 10 data-strategy, taxonomy, privacy, schema, and readiness docs (`85d95ca`). |
| **ST02-PH01-WP10** | Technical & AI Feasibility, Detection Pipeline & Model Evaluation (Prompt 10) | 13 architecture, detection, evaluation, deployment & strategy docs (`8d87c05`). |
| **ST02-PH01-WP11** | Legal, Regulatory, Privacy, Security & Digital Trust Assessment (Prompt 11) | 14 legal, privacy, threat-model, security, trust & readiness-gate docs (`d38e0cb`). |
| **ST03-PH01-WP01** | Product Requirements Document (PRD), MVP Scope & Prioritisation (Prompt 12) | 15 PRD & product-definition docs (`ab15b9e`). |
| **ST03-PH02-WP01** | Complete Functional Specs, User Stories, Rules & Backlog (Prompt 13) | 14 functional-spec, API, screen, DoR, RTM & 22-task backlog docs (`fa7667a`). |
| **ST03-PH03-WP01** | System Architecture, Component Design, 12 ADRs & Diagrams (Prompt 14) | 20 architecture, ER, security, privacy, deployment & ADR docs (`706c0a2`). |
| **ST03-PH04-WP01** | Database Design, Data Modelling, Drizzle Spec & Lifecycle (Prompt 15) | 21 database, data-classification, ER, retention, Redis, migration & backup docs (`72d6a33`). |
| **ST03-PH05-WP01** | AI/ML Detection Engine, Threat Intel & Model Governance (Prompt 16) | 18 AI/ML, Bangla/Banglish, rule-engine, URL intel, evaluation & drift docs (`d9c2162`). |
| **ST03-PH06-WP01** | Security Engineering, Privacy Controls & AppSec Blueprint (Prompt 17) | 20 security, STRIDE, CSP/headers, RBAC/MFA, SSRF, SDLC, IR & `SEC-TASK-*` backlog docs in `docs/08-security-and-privacy/`. |
| **ST04-PH01-WP02** | Complete UX Strategy, IA, User Journeys & Experience Design (Prompt 18) | 22 UX strategy, IA, journey, wireframe, Bangla-first, a11y, trust, analytics, test-plan & backlog docs in `docs/09-ux/`. |
| **ST04-PH01-WP03** | Brand Identity, Visual Direction, Design System & UI Components (Prompt 19) | 17 brand strategy, visual direction, logo, colour, typography, token, icon, component, verdict, screen, responsive, motion, a11y, voice, handoff & decision docs in `docs/10-brand/`. |
| **ST04-PH01-WP04** | Detailed UX Wireframes, Screen Layouts & Interaction Specs (Prompt 20) | 22 screen-by-screen wireframe, global interaction, responsive, a11y, API-traceability & prototype blueprint docs in `docs/11-wireframes/`. |
| **ST04-PH01-WP05** | Interactive UI Prototype, End-to-End Flows & Design Validation (Prompt 21) | Working Next.js UI prototype (`/` , `/report`, `/learn`, `/about`, `/privacy`, `/admin`) with synthetic mocks + 17 docs in `docs/12-prototype/`. |
| **ST04-PH02-WP01** | Frontend Engineering Foundation, Production Architecture & Design System (Prompt 22) | Typed API client, Zod form schemas, security helpers, `ui/` primitives, `AdminShell`, `robots.ts`/`sitemap.ts`, `15/15` unit tests, `8/8` Playwright+`axe-core` tests & 20 docs in `docs/13-frontend/`. |
| **ST04-PH03-WP01** | Public Application Shell, Homepage & Core Navigation (Prompt 23) | Structured 8-section bilingual homepage, `SiteHeader` + `Esc` mobile drawer, 4-column `SiteFooter`, `/check/message` & `/check/url` honest entry points, `14/14` unit tests, `8/8` Playwright+`axe-core` tests & 13 docs in `docs/14-public-app/`. |
| **ST05-PH01-WP01** | Backend Engineering Foundation, DB Schema & API Layer (Prompt 24) | Drizzle schema + `0000_equal_sauron.sql` migration, `AppError`, PII-redacting logger, Upstash REST rate limiter, RBAC `assertRole`, `/api/v1/health/ready`, `18/18` unit tests, `8/8` Playwright tests & 19 docs in `docs/15-backend/`. |
| **ST05-PH02-WP01** | Complete Database Schema Implementation, Relationships & Validation (Prompt 25) | All 15 Drizzle PostgreSQL tables (`src/db/schema/`), clean baseline migration `0000_stale_jamie_braddock.sql`, synthetic fixtures (`src/db/fixtures/`), `22/22` unit tests, `8/8` Playwright tests & 18 docs in `docs/16-database/`. |
| **ST05-PH03-WP01** | Authentication, Session Management, RBAC & Account Security (Prompt 26) | Better Auth `1.7.29` (`drizzleAdapter`, `twoFactor`, `nextCookies`), `/api/auth/[...all]`, `/admin/login`, server-enforced `/admin` guard, 5-role RBAC matrix, `25/25` unit tests, `10/10` Playwright tests & 19 docs in `docs/17-auth/`. |
| **ST05-PH04-WP01** | Message Checking Interface, Submission Workflow & Input Processing (Prompt 27) | `/check/message`, `MessageCheckerForm`, `submitMessageCheck`, `pii-redactor.ts`, `POST /api/v1/analyze/message` (`501 DETECTION_ENGINE_PENDING` honest boundary), `28/28` unit tests, `10/10` Playwright tests & 15 docs in `docs/18-message-checker/`. |
| **ST05-PH05-WP01** | Text Preprocessing Pipeline, Bangla/Banglish Processing & Redaction (Prompt 28) | `preproc-1.0.0` (`src/server/preprocessing/`): NFC Unicode + anomaly detection, Bangla/Banglish/English/Mixed/Uncertain ID, 6-category redaction, structural/URL/entity extraction, integrated into `/api/v1/analyze/message`, `33/33` unit tests, `10/10` Playwright tests & 16 docs in `docs/19-preprocessing/`. |
| **ST05-PH06-WP01** | URL Checking Interface, Normalisation, SSRF Guard & Submission Workflow (Prompt 29) | `/check/url`, `UrlCheckerForm`, `submitUrlCheck`, `url-privacy.ts`, `url-preproc-1.0.0` (`src/server/url-processing/`), `POST /api/v1/analyze/url` (`501 DETECTION_ENGINE_PENDING`), `36/36` unit tests, `10/10` Playwright tests & 18 docs in `docs/20-url-checker/`. |
| **ST05-PH07-WP01** | Unified Analysis Backend, Lifecycle State Machine & Retrieval API (Prompt 30) | `src/server/analysis/` (`lifecycle.ts`, `orchestrator.ts`), `src/server/repositories/analysis.ts`, unified `/api/v1/analyze/{message,url}`, `/api/v1/analysis/[id]/status`, `/api/v1/results/[id]`, `44/44` unit tests, `10/10` Playwright tests & 19 docs in `docs/21-analysis-backend/`. |
| **ST05-PH08-WP01** | Rule-Based Scam Detection Engine, Risk Signals & Evidence Generation (Prompt 31) | `src/server/detection/` (`rules-1.0.0`, `agg-1.0.0`, 17 signals, 17 active + 1 inactive rule, 29-sample synthetic corpus), integrated into `orchestrateAnalysis`, `51/51` unit tests, `10/10` Playwright tests & 21 docs in `docs/22-rule-engine/`. |
| **ST05-PH09-WP01** | Detection Verdict Engine, Risk Assessment & 4-Category UI Integration (Prompt 32) | `src/server/verdict/` (`policy-1.0.0`), `VerdictResultCard`, `POST /api/v1/analyze/{message,url}` (`200 OK`), `POST /api/v1/feedback`, `58/58` unit tests, `10/10` Playwright+`axe-core` tests & 20 docs in `docs/23-verdict-engine/`. |
| **ST05-PH10-WP01** | Production Result Dashboard, Evidence Presentation & Guidance Experience (Prompt 33) | `src/components/results/` (`VerdictSummary`, `EvidenceList`, `AssessmentExplanation`, `RecommendedActions`, `ResultFeedbackSection`, `ResultDashboard`), `/results/[id]`, `trackResultEvent`, `61/61` unit tests, `10/10` Playwright+`axe-core` tests & 20 docs in `docs/24-results-experience/`. |
| **ST05-PH11-WP01** | Scam Reporting System, Taxonomy, Redaction & Lifecycle API (Prompt 34) | `src/server/reporting/` (`report-tax-1.0.0`, 14 categories, 7 channels, lifecycle, redaction, dedup fingerprint), `src/server/repositories/reports.ts`, `POST /api/v1/reports`, `GET /api/v1/reports/[id]/status`, `/report` production UI, `66/66` unit tests, `10/10` Playwright tests & 21 docs in `docs/25-reporting/`. |
| **ST05-PH12-WP01** | Threat Intelligence Directory, Public Alerts & Indicator Verification (Prompt 35) | `src/server/intelligence/` (`intel-1.0.0`, separation of duties, expiration/revocation, `ThreatIntelligenceService`), `/intelligence`, `/intelligence/[id]`, `/intelligence/correction`, `/api/v1/intelligence*`, `70/70` unit tests, `10/10` Playwright+`axe-core` tests & 21 docs in `docs/26-threat-intelligence/`. |
| **ST05-PH13-WP01** | Admin Dashboard, Moderation Workspace, RBAC & Audit Logs (Prompt 36) | `src/server/admin/` (permissions, audit, notifications, operations, session/page-guard), protected `/admin/*` & `/api/v1/admin/*`, `AdminShell`, `74/74` unit tests, `10/10` Playwright tests & 22 docs in `docs/27-admin/`. |
| **ST05-PH14-WP01** | ML Classification Pipeline, Dataset Validation & Model Registry (Prompt 37) | `ml/` (`synthetic_scam_corpus.jsonl`, `validate_dataset.py`, `train_and_evaluate.py`, `eda_summary.json`, `evaluation_results.json`), `src/server/ml/` (`registry.ts`, `service.ts`), `/api/internal/ml/classify`, `78/78` unit tests, `10/10` Playwright tests & 24 docs in `docs/28-ml/`. |
| **ST05-PH15-WP01** | Unified Detection Intelligence Fusion & Final Verdict Orchestration (Prompt 38) | `src/server/fusion/` (`fusion-1.0.0`, rules + verified intel + fail-safe ML), unified `orchestrateAnalysis` (`componentStatus`, `versions`), admin version visibility, `83/83` unit tests, `10/10` Playwright tests & 22 docs in `docs/29-unified-detection/`. |
| **ST05-PH16-WP01** | Awareness & Education Centre, Guides, Quizzes, Glossary & FAQ (Prompt 39) | `src/server/awareness/` (published-only filtering, RBAC publishing), `/learn`, `/learn/[slug]`, `/learn/what-to-do`, `/learn/quizzes`, `/learn/glossary`, `/learn/faq`, `sitemap.ts`, `86/86` unit tests, `10/10` Playwright+`axe-core` tests & 23 docs in `docs/30-awareness/`. |
| **ST05-PH17-WP01** | User Accounts, Personal Dashboard, History, Saved Resources, Notifications & Privacy Controls (Prompt 40) | `src/server/dashboard/` (strict `ownerUserId` IDOR checks), 10 `/dashboard/*` pages, 6 `/api/v1/dashboard/*` endpoints (`401` unauth, `Cache-Control: no-store`), data export/deletion, `90/90` unit tests, `10/10` Playwright tests & 20 docs in `docs/31-user-dashboard/`. |
| **ST05-PH18-WP01** | Android Application, Share-to-Check & Mobile-First Experience (Prompt 41) | `android-app/` (Expo React Native + `withSajagShareIntent.js` for `ACTION_SEND`/`ACTION_SEND_MULTIPLE`), `GET /api/v1/awareness`, `5/5` Android Vitest tests, `90/90` web tests & 22 docs in `docs/32-android/`. |
| **ST05-PH19-WP01** | System-Wide Integration Testing, Cross-Platform Validation & QA (Prompt 42) | `tests/unit/system-qa-integration.test.ts`, expanded `tests/e2e/smoke.spec.ts` (`12/12` Playwright+`axe-core`), `.github/workflows/ci.yml` Android gate, `93/93` web tests, `5/5` Android tests, `0` prod audit vulnerabilities & 21 docs in `docs/33-quality-assurance/`. |
| **ST05-PH20-WP01** | Security Hardening, Privacy Engineering, Threat Modelling & Compliance Readiness (Prompt 43) | `next.config.ts` strict HTTP security headers & `no-store` routes, `tests/unit/security-hardening.test.ts` (`97/97` web tests, `5/5` Android tests, `12/12` Playwright, controlled backup-restore test), BD legal research & 22 docs in `docs/34-security/`. |
| **ST06-PH01-WP01** | Production Infrastructure, Vercel Deployment, CI/CD & Release Management (Prompt 44) | `vercel.json` (`sin1`, `maxDuration: 15`), `GET /api/v1/status`, `.github/workflows/release.yml`, `tests/unit/deployment-readiness.test.ts` (`100/100` web tests, `5/5` Android tests, `12/12` Playwright) & 20 docs in `docs/35-deployment/`. |
| **ST06-PH02-WP01** | Controlled Pilot Programme, Beta Governance & Phase A Alpha Benchmark (Prompt 45) | `tests/unit/pilot-benchmark.test.ts` (Phase A 10-scenario synthetic benchmark + feedback API), Bangla/English recruitment & consent templates, experiment register & 22 docs in `docs/36-pilot/`. |
| **ST06-PH03-WP01** | Pilot Analysis, Detection Calibration & Release Candidate Validation (Prompt 46) | `v1.0.0-rc.1` record, `tests/unit/release-candidate-benchmark.test.ts` (`10` holdout scenarios, `0` FP), `103/103` web tests, `5/5` Android tests, `12/12` Playwright & 20 docs in `docs/37-refinement/`. |
| **ST06-PH04-WP01** | Production Launch Strategy, Public Release Prep & GTM Communications (Prompt 47) | Web-first gradual rollout strategy, approved claims register, competitive positioning, Bangla/English launch drafts, budget, risk register & 20 docs in `docs/38-launch/`. |
| **ST06-PH05-WP01** | Post-Launch Operations, Monitoring, Incident Management & Support (Prompt 48) | Hardened `src/server/logging/logger.ts`, `src/server/operations/telemetry.ts`, `tests/unit/operations-observability.test.ts` (`106/106` web tests, `5/5` Android tests) & 33 operational docs in `docs/39-operations/`. |
| **ST06-PH06-WP01** | Threat Intelligence Expansion, Partnerships & Ecosystem Integration (Prompt 49) | `src/server/ecosystem/partner-sandbox.ts` (scoped auth, PII screening, cross-partner isolation), `tests/unit/ecosystem-partner.test.ts` (`107/107` web tests, `5/5` Android tests), ScamCheck/CIRT audit & 25 docs in `docs/40-ecosystem/`. |
| **ST06-PH07-WP01** | Product Growth Strategy, User Acquisition, Community & Retention (Prompt 50) | Hardened `src/app/robots.ts`, `tests/unit/growth-seo-analytics.test.ts` (`110/110` web tests, `5/5` Android tests), SEO/editorial/ambassador/budget/crisis plans & 25 docs in `docs/41-growth/`. |
| **ST06-PH08-WP01** | Funding Strategy, Grant Research, Financial Modelling & Sustainability (Prompt 51) | 11-sheet formula-linked `docs/42-funding/SAJAG-FINANCIAL-MODEL.xlsx`, `iDEA`/`Startup BD`/`ISOC`/`Mozilla` grant research, grant/pitch packages & 23 docs in `docs/42-funding/`. |
| **ST06-PH09-WP01** | Legal Structure, Organisational Governance, IP & Compliance Readiness (Prompt 52) | Legal readiness audit, Companies Act 1994 / Copyright Act 2023 / Trademarks Act 2009 / 2025 Ordinances research, draft legal notices, compliance register & 21 docs in `docs/43-legal-governance/`. |
| **ST06-PH10-WP01** | Impact Measurement, M&E, Social Impact & Evidence Reporting (Prompt 53) | `src/server/impact/metrics.ts`, `tests/unit/impact-measurement.test.ts` (`111/111` web tests, `5/5` Android tests), Theory of Change, Indicator Dictionary & 24 docs in `docs/44-impact/`. |
| **ST06-PH11-WP01** | Product Expansion Strategy, Scalability & Long-Term Roadmap (Prompt 54) | Maturity audit, 4-layer vision, Bangla/Banglish AI & OCR strategy, scalability architecture, 1k–1M MAU capacity model, 7-gate governance & 24 docs in `docs/45-expansion/`. |
| **ST06-PH12-WP01** | Project Consolidation, Audit, Roadmap Reconciliation & Master Blueprint (Prompt 55) | Audited `51` doc dirs (`987` files) & `v1.0.0-rc.1` repo, reconciled conflicts/traceability/registers, created Master Execution Blueprint & 29 docs in `docs/46-consolidation/`. |
| **ST06-PH13-WP01** | Final MVP Scope Lock, Development Sprint Planning & Controlled Execution (Prompt 56) | Locked MVP scope at `v1.0.0-rc.1`, mapped `EX-01`–`EX-07` into Sprints 7–10 with Gates `G1`–`G4`, DoR/DoD & Sprint 7 Brief across 16 docs in `docs/47-execution/`. |
| **ST06-PH14-WP01** | Sprint 1: Repository Engineering Foundation, Dev Environment & CI/CD (Prompt 57) | Audited repo baseline, added `.nvmrc`, `prettier` (`format`/`format:check`), CI `format:check` gate, verified all checks & wrote 18 docs in `docs/48-foundation/`. |
| **ST06-PH15-WP01** | Sprint 2: Frontend Design System, Brand, UI Library & Showcase (Prompt 58) | Audited existing tokens/components, added non-prod `/dev/design-system` showcase + `axe-core` spec (`113/113` tests), wrote 18 docs in `docs/49-design-system/`. |
| **ST06-PH16-WP01** | Sprint 3: Public Application Shell, Homepage & Informational Routes (Prompt 59) | Audited public app, added `/how-it-works`, `/terms`, `/help` + `sitemap.ts` + `public-routes.test.tsx` (`116/116` tests), wrote 19 docs in `docs/50-public-app/`. |
| **ST06-PH17-WP01** | Sprint 4: Message Checker Interface, Privacy & Workflow Integration (Prompt 60) | Audited `/check/message`, `MessageCheckerForm`, `pii-redactor` & `/api/v1/analyze/message`, added `message-checker-form.test.tsx` (`118/118` tests), wrote 19 docs in `docs/51-message-checker/`. |
| **ST06-PH18-WP01** | Sprint 5: URL Checker, Normalisation & Secure Analysis Workflow (Prompt 61) | Audited `/check/url`, `preprocessUrl()`, SSRF guard & `/api/v1/analyze/url`, added `url-checker-form.test.tsx` (`120/120` tests), wrote 21 docs in `docs/52-url-checker/`. |
| **ST06-PH19-WP01** | Sprint 6: Unified Analysis Backend, Lifecycle & Result Retrieval (Prompt 62) | Audited `orchestrateAnalysis()`, lifecycle, repositories, `/results/[id]` & `/analysis/[id]/status`, verified `120/120` tests & build, wrote 20 docs in `docs/53-unified-analysis/`. |
| **ST06-PH20-WP01** | Sprint 7: Rule-Based Detection Engine, BD Patterns & Evidence (Prompt 63) | Audited `src/server/detection/` (`rules-message`, `rules-url`, `signals`, `aggregator`, `registry`, `corpus`), verified `120/120` tests & build, wrote 19 docs in `docs/54-rule-engine/`. |
| **ST06-PH21-WP01** | Sprint 8: ML Classification Pipeline, Dataset Governance & Safe Integration (Prompt 64) | Audited `ml/`, `src/server/ml/`, `/api/internal/ml/classify` & `ml-pipeline.test.ts` (`4/4` tests), verified `120/120` suite & build, wrote 24 docs in `docs/55-ml-classification/`. |
| **ST06-PH22-WP01** | Sprint 9: Verified Threat Intelligence Integration & Provenance (Prompt 65) | Audited `src/server/intelligence/`, normalisation, lifecycle & external licensing, verified `4/4` intel + `120/120` suite & build, wrote 21 docs in `docs/56-threat-intelligence-integration/`. |
| **ST06-PH23-WP01** | Sprint 10: Evidence Fusion, Explanation Engine & Verdict Orchestration (Prompt 66) | Audited `src/server/fusion/`, `src/server/verdict/`, `explanations.ts` & `policy.ts`, verified `120/120` suite & build, wrote 20 docs in `docs/57-evidence-fusion/`. |
| **ST06-PH24-WP01** | Sprint 11: Production Results Experience, Evidence UI & Feedback (Prompt 67) | Audited `/results/[id]`, `ResultDashboard`, `ResultPageClient` & `ResultFeedbackSection`, verified `120/120` suite & build, wrote 22 docs in `docs/58-production-results/`. |

### Pending Work Packages
| WP ID | Title | Dependencies |
| :--- | :--- | :--- |
| **ST02-PH02-WP01** | Field Research Execution (18–24 User Interviews + Survey + `scamcheck.gov.bd` Benchmark) | Owner approval of Field Research Proposal |
| **ST02-PH01-WP04** | Technical Compatibility Spikes (Better Auth, Neon region, external ML/URL host) | Owner approval |
| **ST04-PH02-WP01** | Remote GitHub & Vercel Preview Linking | `DEC-012` (Owner provisioning) |

---

## Decisions Awaiting Owner Approval

1. **Gate G0 Conditional Go:** Approve Field Research Proposal (interviews/survey) and local legal counsel review.
2. **DEC-015:** Approve deferring Screenshot OCR, Public Phone Directory, and Institutional APIs to Horizon 2/3.
3. **DEC-012:** Remote GitHub (`kaziakil/SAJAG`) & Vercel project provisioning.

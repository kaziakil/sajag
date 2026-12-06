# SAJAG (সজাগ) — Master Project Roadmap

This document is the source of truth for the eight approved project stages and six approval gates. **Do not alter the number or order of stages, or bypass any approval gate, without explicit project owner approval.**

---

## Approval Gates Overview

| Gate | Name | Trigger Point | Required Approval |
| :--- | :--- | :--- | :--- |
| **G0** | Research and Validation Approval | End of Stage 2 | Project Owner |
| **G1** | Product Requirements and Architecture Approval | End of Stage 3 | Project Owner |
| **G2** | Brand, UX/UI and Prototype Approval | End of Stage 4 | Project Owner |
| **G3** | Functional Alpha Approval | End of Stage 5 | Project Owner |
| **G4** | Quality, Security and Privacy Approval | End of Stage 6 | Project Owner |
| **G5** | Production Launch Approval | End of Stage 7 | Project Owner |

---

## Stage-by-Stage Roadmap

### Stage 1: Project Initiation and Governance
- **Objective:** Inspect the workspace, establish documentation architecture, governance rules, approved technology stack, risk/decision registers, and deployment strategy.
- **Key Deliverables:**
  - Environment inspection & compatibility assessment
  - `docs/` directory structure
  - `PROJECT_OVERVIEW.md`, `PROJECT_ROADMAP.md`, `TECHNOLOGY_STACK.md`, `DEVELOPMENT_GUIDELINES.md`
  - `AGENT_GOVERNANCE.md`, `DECISION_LOG.md`, `RISK_REGISTER.md`, `PROJECT_STATUS.md`
  - `VERCEL_DEPLOYMENT_STRATEGY.md`
  - Git repository initialisation
- **Gate:** Owner review and approval of Stage 1 foundation before beginning Stage 2.

### Stage 2: Research and Validation
- **Objective:** Validate Bangladesh scam patterns, refine the threat taxonomy, assess language nuances (Bangla, Banglish, English), review legal/privacy constraints, and verify third-party provider compatibility.
- **Key Work Packages:**
  - Local scam taxonomy & linguistic corpus research
  - User needs & moment-of-decision workflow validation
  - Bangladesh legal, regulatory & data-privacy review scoping (with qualified counsel review plan)
  - Technical compatibility spikes (Better Auth, Neon, Upstash, URL isolation, ML hosting)
- **Key Deliverables:** Research synthesis, validated threat taxonomy v1, provider compatibility report, updated risk & decision logs.
- **Approval Gate:** **G0 — Research and Validation Approval**.

### Stage 3: Product Definition and Architecture
- **Objective:** Define formal product requirements, verdict policies, data models, API contracts, security/SSRF architecture, and privacy/retention policies.
- **Key Work Packages:**
  - Product Requirements Document (PRD) & MVP scope lock
  - Detection & verdict policy specification (deterministic rules, threat-intel matching, ML boundaries)
  - System architecture, database schema design, and REST API contracts
  - Security & privacy architecture (SSRF-isolated URL inspector, PII redaction, moderation & appeal workflows)
- **Key Deliverables:** PRD, system architecture spec, data & API contracts, security/privacy spec.
- **Approval Gate:** **G1 — Product Requirements and Architecture Approval**.

### Stage 4: Brand, UX/UI and Engineering Foundation
- **Objective:** Establish visual identity, Bangla/Latin typography, accessible component system, and core engineering scaffolding (CI/CD, database migrations, environments).
- **Key Work Packages:**
  - Brand identity & restrained verdict colour system
  - Mobile-first UX/UI wireframes & interactive prototypes (all states: empty, loading, 4 verdicts, errors, rate limits)
  - Next.js App Router + Tailwind + shadcn/ui + typography foundation
  - Drizzle + Neon migrations pipeline, Upstash Redis setup, GitHub Actions CI, Vercel Dev/Preview environments
- **Key Deliverables:** UX specs (`docs/09-ux/`), brand & design system (`docs/10-brand/`), detailed wireframes & prototype blueprint (`docs/11-wireframes/`), engineering scaffold, verified CI/CD & preview deployments.
- **Approval Gate:** **G2 — Brand, UX/UI and Prototype Approval**.

### Stage 5: Core Product Implementation
- **Objective:** Build the core SAJAG user-facing application, deterministic + threat-intel detection pipeline, isolated URL inspection, baseline ML service, reporting, and moderation workflows.
- **Key Work Packages:**
  - Consumer scam-check UI (Bangla, Banglish, English) & four-verdict result presentation
  - Deterministic rules engine & threat-intelligence matching service
  - SSRF-protected isolated URL inspection service
  - Baseline Python/scikit-learn ML classifier & FastAPI inference integration (if required by architecture)
  - Community reporting, PII redaction pipeline, and human moderation / admin RBAC dashboard
- **Key Deliverables:** Functional alpha application deployed to Preview/Staging with end-to-end core flows.
- **Approval Gate:** **G3 — Functional Alpha Approval**.

### Stage 6: Integration, Quality Assurance and Security
- **Objective:** Execute comprehensive functional, accessibility, performance, security, and privacy testing, and remediate findings prior to pilot.
- **Key Work Packages:**
  - Unit, integration, and E2E test suites (Vitest, RTL, Playwright)
  - Accessibility (axe-core, WCAG 2.2 AA) & Core Web Vitals (Lighthouse CI: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1) verification
  - Security audit & penetration/SSRF testing, logging/PII leak verification
  - Legal/privacy policy & consent flow verification
- **Key Deliverables:** QA & test coverage report, accessibility & performance audit, security & privacy sign-off package.
- **Approval Gate:** **G4 — Quality, Security and Privacy Approval**.

### Stage 7: Pilot, Deployment and Launch
- **Objective:** Conduct a controlled pilot, validate monitoring/alerting and rollback procedures, and execute production launch.
- **Key Work Packages:**
  - Controlled beta/pilot with target users & feedback collection
  - Production environment hardening (Sentry, Vercel Analytics/Speed Insights, PostHog if approved)
  - Runbooks, incident response, and moderation SOPs
  - Production deployment & public launch
- **Key Deliverables:** Pilot findings report, production readiness checklist, operational runbooks, live production release.
- **Approval Gate:** **G5 — Production Launch Approval**.

### Stage 8: Operations and Growth
- **Objective:** Operate, monitor, and iteratively improve detection accuracy, threat intelligence, and institutional partnerships.
- **Key Work Packages:**
  - Ongoing moderation, false-positive/appeal handling, and taxonomy updates
  - Multilingual transformer evaluation & ML model iteration
  - Institutional integration pilots (banks, MFS providers, telecoms)
  - Sustainable growth & community trust initiatives
- **Key Deliverables:** Periodic operations, threat-intelligence, and model-performance reports.

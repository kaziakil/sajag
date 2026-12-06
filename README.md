# SAJAG (সজাগ)

**Bangla-first digital scam detection, verification, and threat-intelligence platform.**

> *"Before you send money or share a code, check it here."*

---

## Project Status

- **Current Stage:** Stage 1 — Project Initiation and Governance
- **Status:** Foundation & Governance Setup Complete (Awaiting Owner Review)
- **Next Stage:** Stage 2 — Research and Validation (Gate G0)

See [PROJECT_STATUS.md](docs/01-governance/PROJECT_STATUS.md) for live progress, blockers, and pending decisions.

## Documentation Map

| Directory | Purpose | Key Documents |
| :--- | :--- | :--- |
| `docs/00-project-overview/` | Product vision, scope, and master roadmap | [PROJECT_OVERVIEW.md](docs/00-project-overview/PROJECT_OVERVIEW.md), [PROJECT_ROADMAP.md](docs/00-project-overview/PROJECT_ROADMAP.md) |
| `docs/01-governance/` | Governance, operating rules, decisions, risks, and status | [AGENT_GOVERNANCE.md](docs/01-governance/AGENT_GOVERNANCE.md), [AGENT_OPERATING_PROTOCOL.md](docs/01-governance/AGENT_OPERATING_PROTOCOL.md), [WORK_PACKAGE_REGISTER.md](docs/01-governance/WORK_PACKAGE_REGISTER.md), [DECISION_LOG.md](docs/01-governance/DECISION_LOG.md), [RISK_REGISTER.md](docs/01-governance/RISK_REGISTER.md), [PROJECT_STATUS.md](docs/01-governance/PROJECT_STATUS.md), [PROJECT_CONTEXT_HANDOVER.md](docs/01-governance/PROJECT_CONTEXT_HANDOVER.md) |
| `docs/02-research-and-validation/` | Scam landscape, evidence register, ecosystem map & G0 brief | [BANGLADESH_DIGITAL_SCAM_LANDSCAPE.md](docs/02-research-and-validation/BANGLADESH_DIGITAL_SCAM_LANDSCAPE.md), [EVIDENCE_AND_STATISTICS_REGISTER.md](docs/02-research-and-validation/EVIDENCE_AND_STATISTICS_REGISTER.md), [EXISTING_SOLUTIONS_AND_ECOSYSTEM_MAP.md](docs/02-research-and-validation/EXISTING_SOLUTIONS_AND_ECOSYSTEM_MAP.md), [PROBLEM_AND_OPPORTUNITY_ASSESSMENT.md](docs/02-research-and-validation/PROBLEM_AND_OPPORTUNITY_ASSESSMENT.md), [RESEARCH_HYPOTHESES_AND_VALIDATION_BACKLOG.md](docs/02-research-and-validation/RESEARCH_HYPOTHESES_AND_VALIDATION_BACKLOG.md), [PROBLEM_VALIDATION_DECISION_BRIEF.md](docs/02-research-and-validation/PROBLEM_VALIDATION_DECISION_BRIEF.md) |
| `docs/03-product-requirements/` | User requirements catalogue, PRD, verdict policies | [USER_REQUIREMENTS_CATALOGUE.md](docs/03-product-requirements/USER_REQUIREMENTS_CATALOGUE.md) |
| `docs/04-architecture/` | System design, approved stack, API & data contracts | [TECHNOLOGY_STACK.md](docs/04-architecture/TECHNOLOGY_STACK.md) |
| `docs/05-brand-and-design/` | Visual identity, Bangla/Latin typography, UX/UI specs | *(Stage 4)* |
| `docs/06-development/` | Coding standards, Git workflow, and conventions | [DEVELOPMENT_GUIDELINES.md](docs/06-development/DEVELOPMENT_GUIDELINES.md), [GIT_AND_RELEASE_WORKFLOW.md](docs/06-development/GIT_AND_RELEASE_WORKFLOW.md) |
| `docs/07-testing-and-quality/` | Definition of Done, test plans, a11y & perf audits | [DEFINITION_OF_DONE.md](docs/07-testing-and-quality/DEFINITION_OF_DONE.md) |
| `docs/08-security-and-privacy/` | Threat model, AppSec, SSRF, privacy, IR & security backlog | [COMPLETE_APPLICATION_THREAT_MODEL.md](docs/08-security-and-privacy/COMPLETE_APPLICATION_THREAT_MODEL.md), [SECURITY_IMPLEMENTATION_BACKLOG.md](docs/08-security-and-privacy/SECURITY_IMPLEMENTATION_BACKLOG.md), [SECURITY_AND_PRIVACY_DECISION_BRIEF.md](docs/08-security-and-privacy/SECURITY_AND_PRIVACY_DECISION_BRIEF.md) |
| `docs/09-ux/` | UX strategy, IA, journeys, wireframes & usability plan | [UX_STRATEGY_AND_DESIGN_DECISION_BRIEF.md](docs/09-ux/UX_STRATEGY_AND_DESIGN_DECISION_BRIEF.md), [COMPLETE_INFORMATION_ARCHITECTURE.md](docs/09-ux/COMPLETE_INFORMATION_ARCHITECTURE.md) |
| `docs/10-brand/` | Brand identity, visual direction, design tokens & UI components | [BRAND_AND_DESIGN_SYSTEM_DECISION_BRIEF.md](docs/10-brand/BRAND_AND_DESIGN_SYSTEM_DECISION_BRIEF.md), [BRAND_AND_DESIGN_DECISION_REGISTER.md](docs/10-brand/BRAND_AND_DESIGN_DECISION_REGISTER.md) |
| `docs/11-wireframes/` | Detailed UX wireframes, interaction flows, a11y & prototype blueprint | [WIREFRAME_DECISION_BRIEF.md](docs/11-wireframes/WIREFRAME_DECISION_BRIEF.md), [SCREEN_API_AND_REQUIREMENTS_TRACEABILITY.md](docs/11-wireframes/SCREEN_API_AND_REQUIREMENTS_TRACEABILITY.md), [INTERACTIVE_PROTOTYPE_BLUEPRINT.md](docs/11-wireframes/INTERACTIVE_PROTOTYPE_BLUEPRINT.md) |
| `docs/12-prototype/` | Interactive UI prototype architecture, QA, validation & handover | [PROTOTYPE_ARCHITECTURE_AND_SETUP.md](docs/12-prototype/PROTOTYPE_ARCHITECTURE_AND_SETUP.md), [QUALITY_ASSURANCE_REPORT.md](docs/12-prototype/QUALITY_ASSURANCE_REPORT.md), [KNOWN_LIMITATIONS_AND_PENDING_DECISIONS.md](docs/12-prototype/KNOWN_LIMITATIONS_AND_PENDING_DECISIONS.md) |
| `docs/13-frontend/` | Production frontend architecture, design tokens, components & testing | [FRONTEND_ENGINEERING_FOUNDATION.md](docs/13-frontend/FRONTEND_ENGINEERING_FOUNDATION.md), [PRODUCTION_FRONTEND_ARCHITECTURE.md](docs/13-frontend/PRODUCTION_FRONTEND_ARCHITECTURE.md), [FRONTEND_FOUNDATION_DECISION_BRIEF.md](docs/13-frontend/FRONTEND_FOUNDATION_DECISION_BRIEF.md) |
| `docs/14-public-app/` | Public shell, 8-section homepage, navigation & QA reports | [PUBLIC_APPLICATION_SHELL_IMPLEMENTATION.md](docs/14-public-app/PUBLIC_APPLICATION_SHELL_IMPLEMENTATION.md), [HOMEPAGE_IMPLEMENTATION.md](docs/14-public-app/HOMEPAGE_IMPLEMENTATION.md), [PUBLIC_NAVIGATION_TEST_REPORT.md](docs/14-public-app/PUBLIC_NAVIGATION_TEST_REPORT.md) |
| `docs/15-backend/` | Backend foundation, Drizzle schema, migrations, rate-limit & logging | [BACKEND_ENGINEERING_FOUNDATION.md](docs/15-backend/BACKEND_ENGINEERING_FOUNDATION.md), [DRIZZLE_SCHEMA_AND_MIGRATION_IMPLEMENTATION.md](docs/15-backend/DRIZZLE_SCHEMA_AND_MIGRATION_IMPLEMENTATION.md), [BACKEND_FOUNDATION_DECISION_BRIEF.md](docs/15-backend/BACKEND_FOUNDATION_DECISION_BRIEF.md) |
| `docs/16-database/` | 15-table Drizzle schema, ERD, constraints, migrations & fixtures | [DATABASE_IMPLEMENTATION_OVERVIEW.md](docs/16-database/DATABASE_IMPLEMENTATION_OVERVIEW.md), [UPDATED_ENTITY_RELATIONSHIP_DIAGRAM.md](docs/16-database/UPDATED_ENTITY_RELATIONSHIP_DIAGRAM.md), [DATABASE_TESTING_AND_VALIDATION_REPORT.md](docs/16-database/DATABASE_TESTING_AND_VALIDATION_REPORT.md) |
| `docs/17-auth/` | Better Auth integration, staff login, RBAC matrix & security | [AUTHENTICATION_ARCHITECTURE_IMPLEMENTATION.md](docs/17-auth/AUTHENTICATION_ARCHITECTURE_IMPLEMENTATION.md), [ROLE_AND_PERMISSION_MATRIX.md](docs/17-auth/ROLE_AND_PERMISSION_MATRIX.md), [AUTHENTICATION_TESTING_REPORT.md](docs/17-auth/AUTHENTICATION_TESTING_REPORT.md) |
| `docs/18-message-checker/` | Message checker UI, validation, PII warning & API boundary | [MESSAGE_CHECKER_IMPLEMENTATION.md](docs/18-message-checker/MESSAGE_CHECKER_IMPLEMENTATION.md), [SENSITIVE_INFORMATION_WARNING_AND_REDACTION.md](docs/18-message-checker/SENSITIVE_INFORMATION_WARNING_AND_REDACTION.md), [TESTING_AND_QUALITY_ASSURANCE.md](docs/18-message-checker/TESTING_AND_QUALITY_ASSURANCE.md) |
| `docs/19-preprocessing/` | Unicode normalisation, Bangla/Banglish ID, redaction & feature extraction | [TEXT_PREPROCESSING_ARCHITECTURE.md](docs/19-preprocessing/TEXT_PREPROCESSING_ARCHITECTURE.md), [REDACTION_ENGINE_IMPLEMENTATION.md](docs/19-preprocessing/REDACTION_ENGINE_IMPLEMENTATION.md), [TESTING_AND_EVALUATION_REPORT.md](docs/19-preprocessing/TESTING_AND_EVALUATION_REPORT.md) |
| `docs/16-database/` | 15-table Drizzle schema, ERD, constraints, migrations & fixtures | [DATABASE_IMPLEMENTATION_OVERVIEW.md](docs/16-database/DATABASE_IMPLEMENTATION_OVERVIEW.md), [UPDATED_ENTITY_RELATIONSHIP_DIAGRAM.md](docs/16-database/UPDATED_ENTITY_RELATIONSHIP_DIAGRAM.md), [DATABASE_TESTING_AND_VALIDATION_REPORT.md](docs/16-database/DATABASE_TESTING_AND_VALIDATION_REPORT.md) |
| `docs/17-auth/` | Better Auth integration, staff login, RBAC matrix & security | [AUTHENTICATION_ARCHITECTURE_IMPLEMENTATION.md](docs/17-auth/AUTHENTICATION_ARCHITECTURE_IMPLEMENTATION.md), [ROLE_AND_PERMISSION_MATRIX.md](docs/17-auth/ROLE_AND_PERMISSION_MATRIX.md), [AUTHENTICATION_TESTING_REPORT.md](docs/17-auth/AUTHENTICATION_TESTING_REPORT.md) |
| `docs/18-message-checker/` | Message checker UI, validation, PII warning & API boundary | [MESSAGE_CHECKER_IMPLEMENTATION.md](docs/18-message-checker/MESSAGE_CHECKER_IMPLEMENTATION.md), [SENSITIVE_INFORMATION_WARNING_AND_REDACTION.md](docs/18-message-checker/SENSITIVE_INFORMATION_WARNING_AND_REDACTION.md), [TESTING_AND_QUALITY_ASSURANCE.md](docs/18-message-checker/TESTING_AND_QUALITY_ASSURANCE.md) |
| `docs/19-preprocessing/` | Unicode normalisation, Bangla/Banglish ID, redaction & feature extraction | [TEXT_PREPROCESSING_ARCHITECTURE.md](docs/19-preprocessing/TEXT_PREPROCESSING_ARCHITECTURE.md), [REDACTION_ENGINE_IMPLEMENTATION.md](docs/19-preprocessing/REDACTION_ENGINE_IMPLEMENTATION.md), [TESTING_AND_EVALUATION_REPORT.md](docs/19-preprocessing/TESTING_AND_EVALUATION_REPORT.md) |
| `docs/09-deployment-and-infrastructure/` | Vercel environments, CI/CD, migrations, rollback | [VERCEL_DEPLOYMENT_STRATEGY.md](docs/09-deployment-and-infrastructure/VERCEL_DEPLOYMENT_STRATEGY.md) |
| `docs/10-operations-and-maintenance/` | Runbooks, moderation SOPs, incident response | *(Stage 7 / 8)* |
| `docs/11-business-and-growth/` | Institutional partnerships, adoption, growth | *(Stage 8)* |
| `docs/12-project-reports/` | Stage completion reports and gate reviews | *(Ongoing)* |

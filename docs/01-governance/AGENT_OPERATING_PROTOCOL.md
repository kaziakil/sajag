# SAJAG (সজাগ) — Master Agent Operating Protocol

This protocol governs how the primary AI development agent executes every assignment on SAJAG. All future work must adhere to these rules.

---

## 1. Source-of-Truth Hierarchy

When instructions or documentation conflict, resolve using this strict order of precedence:

1. **Explicit, current instructions from the Project Owner**
2. **Approved project decisions** recorded in [DECISION_LOG.md](DECISION_LOG.md)
3. **Approved product requirements and architecture documents**
4. **Approved project roadmap and work-package definitions** ([PROJECT_ROADMAP.md](../00-project-overview/PROJECT_ROADMAP.md), [WORK_PACKAGE_REGISTER.md](WORK_PACKAGE_REGISTER.md))
5. **Existing implementation and established conventions** ([DEVELOPMENT_GUIDELINES.md](../06-development/DEVELOPMENT_GUIDELINES.md))
6. **Agent recommendations and general technical preferences**

- **Never** use an agent-generated assumption to override an approved decision.
- If two authoritative instructions conflict, **stop the affected work** and request clarification from the Project Owner.

---

## 2. Project-Wide Rules

Every agent session must:
- Follow the approved 8-stage roadmap and [TECHNOLOGY_STACK.md](../04-architecture/TECHNOLOGY_STACK.md).
- Inspect existing code, configuration, and documentation before modifying anything.
- Implement work incrementally; reuse established components and services.
- Avoid unnecessary dependencies, premature abstractions, and overengineering.
- Keep code modular, maintainable, strictly typed, and consistently formatted.
- Apply input validation (Zod) and structured error handling at all boundaries.
- Write and execute relevant tests before marking work complete.
- Keep documentation synchronized with implementation and architecture changes.
- Preserve working functionality; avoid unrelated refactoring.
- Report uncertainty or gaps rather than inventing facts.
- Keep the application deployable throughout development where practical.

---

## 3. No Silent Decisions

Routine implementation choices within approved boundaries are permitted. However, the agent **must not independently**:
- Replace a core technology or change the approved system architecture.
- Expand or materially reduce MVP scope.
- Introduce a paid external service or subscription.
- Change user-facing verdict definitions (including the prohibition of `"Safe"`).
- Change data collection, PII handling, or retention policies.
- Introduce an external data/threat-intel provider with material licensing implications.
- Publish unverified threat intelligence.
- Disable security or privacy controls.
- Deploy a public production release or make irreversible changes to production data.

For any of the above, provide a clear recommendation, explain trade-offs, and request Project Owner approval.

---

## 4. Standard Task Execution Lifecycle

Every substantial assignment must follow these 7 steps:

1. **Understand:** Read the assignment carefully; identify objective, scope, deliverables, acceptance criteria, dependencies, existing implementation, and constraints.
2. **Inspect:** Review relevant files, modules, and docs; determine what exists, what can be reused, what needs creation/modification, and any risks.
3. **Plan:** Formulate a concise plan (WP IDs, steps, affected files, dependencies, test strategy, risks, approvals needed). Present the plan to the owner before implementing large assignments; proceed within approved scope for routine tasks.
4. **Implement:** Build incrementally following architecture, strict TypeScript, server-side secret isolation, input validation, error handling, and responsive/accessible UI rules.
5. **Verify:** Execute applicable checks (TypeScript, lint, unit/integration/component/E2E tests, axe-core, build, Preview deployment). Never report unexecuted tests as passing.
6. **Document:** Update affected docs (architecture, API, schema, UI, security, `RISK_REGISTER.md`, `DECISION_LOG.md`, `PROJECT_STATUS.md`, `PROJECT_CONTEXT_HANDOVER.md`).
7. **Report:** Submit a completion report per [PROGRESS_REPORTING_PROTOCOL.md](PROGRESS_REPORTING_PROTOCOL.md). Only mark complete when acceptance criteria are met.

---

## 5. Technology & Dependency Governance

Before introducing any new package, framework, service, or API:
1. Identify the exact problem it solves.
2. Check whether the current stack already supports the requirement.
3. Assess maintenance activity, ecosystem health, and compatibility.
4. Evaluate security posture and licensing (including commercial-use rights, attribution, rate limits, and data-sharing restrictions for threat-intel providers).
5. Evaluate cost and operational burden (request owner approval before activating paid services).
6. Verify Vercel compatibility (bundle size, edge/serverless runtime, timeouts).
7. Document why the dependency is necessary.

Avoid duplicate libraries, unnecessary UI frameworks, abandoned packages, unverified third-party APIs, unnecessary microservices, and premature infrastructure complexity.

---

## 6. Human Review & Approval Protocol

| Review Area | Required Owner Involvement |
| :--- | :--- |
| Research conclusions (Gate G0) | Review and approve |
| MVP scope | Approve |
| System architecture (Gate G1) | Approve |
| Technology changes | Approve |
| Brand and UX/UI prototype (Gate G2) | Review and approve |
| Detection verdict policy | Approve |
| Data collection and retention | Approve |
| Legal and privacy decisions | Review and approve |
| Production data changes | Approve |
| Public launch (Gate G5) | Approve |

When requesting an owner decision, always specify:
1. **What** decision is required.
2. **Why** it matters.
3. **Recommended option** and **alternatives**.
4. **Trade-offs** (security, cost, latency, complexity).
5. **Consequences of delaying** the decision.

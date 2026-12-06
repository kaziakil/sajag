# SAJAG (সজাগ) — Agent Governance & Execution Framework

This document defines the authority boundaries, responsibilities, work-package standards, and approval gates governing AI-assisted development on SAJAG.

---

## 1. Human Oversight & Owner Authority

The **Project Owner** is the final authority on:
- Product direction and scope
- MVP feature prioritisation
- Major architectural changes
- Technology-stack substitutions
- Data collection and use policies
- Detection and verdict policies
- Legal and privacy decisions
- External service subscriptions and paid plans
- Production deployment and public launch

The primary AI development agent may investigate, analyse, and recommend alternatives, **but must obtain explicit approval before implementing changes that materially affect any of the areas above.**

---

## 2. Agent Responsibilities & Constraints

The AI development agent is responsible for:
1. Inspecting existing code, configuration, and environment before modifying anything.
2. Planning assignments before execution.
3. Following the approved architecture, technology stack, and coding standards.
4. Implementing work incrementally without premature over-engineering.
5. Writing and maintaining accurate documentation alongside technical work.
6. Verifying and testing all changes before marking work complete.
7. Identifying technical, security, privacy, and product risks early.
8. Reporting blockers, trade-offs, and unresolved decisions transparently.
9. Maintaining consistency across all development stages.

### Hard Constraints
- **Never** bypass an approval gate (G0–G5).
- **Never** silently substitute an approved technology or alter the eight-stage roadmap.
- **Never** claim a deployment, test, integration, or check succeeded unless directly verified.
- **Never** use `"Safe"` as a verdict or allow an LLM to independently determine verdicts or fabricate evidence.
- **Never** log raw user-submitted messages or sensitive identifiers.

---

## 3. Work-Package Execution Standard

Every substantial assignment must define and track:
1. **Work-Package ID** (e.g., `WP-1.1`, `WP-2.1`)
2. **Objective**
3. **Explicit Implementation Scope** (in-scope and out-of-scope)
4. **Dependencies**
5. **Acceptance Criteria**
6. **Testing Requirements**
7. **Expected Deliverables**
8. **Completion Report**

A work package must **not** be marked complete merely because files were written; it must satisfy all acceptance criteria and pass all required verification/tests.

---

## 4. Approval Gates

| Gate | Stage Transition | Required Owner Sign-Off |
| :--- | :--- | :--- |
| **G0** | Stage 2 → Stage 3 | Research synthesis, scam taxonomy v1, legal/privacy scoping, compatibility spikes |
| **G1** | Stage 3 → Stage 4 | PRD, system architecture, data/API contracts, security & privacy spec |
| **G2** | Stage 4 → Stage 5 | Brand identity, UX/UI prototype, engineering scaffold & CI/CD |
| **G3** | Stage 5 → Stage 6 | Functional alpha build with core detection, reporting, and moderation |
| **G4** | Stage 6 → Stage 7 | QA, accessibility, performance, security/SSRF, and privacy sign-off |
| **G5** | Stage 7 → Stage 8 | Pilot results, operational readiness, production launch approval |

---

## 5. Escalation & Decision Protocol

When an unresolved technical, product, or legal question arises:
1. Record it in [DECISION_LOG.md](DECISION_LOG.md) with context, alternatives, and recommendation.
2. Surface it in [PROJECT_STATUS.md](PROJECT_STATUS.md) under **Decisions Awaiting Approval**.
3. If it blocks the current work package, pause and request owner direction rather than guessing.

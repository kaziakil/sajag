# SAJAG (সজাগ) — Decision & Change Management Protocol

Defines how technical decisions, requirement changes, and MVP scope are governed throughout SAJAG development.

---

## 1. Technical Decision Records

Significant technical or product decisions must be logged in [DECISION_LOG.md](DECISION_LOG.md) (or as dedicated Architecture Decision Records under `docs/04-architecture/` for complex designs) with:
- **Decision ID** (`DEC-xxx` or `ADR-xxx`)
- **Title & Date**
- **Context & Problem Statement**
- **Available Alternatives**
- **Recommended Option**
- **Advantages & Disadvantages**
- **Security Implications**
- **Cost Implications**
- **Vercel Compatibility Implications**
- **Long-Term Maintenance Implications**
- **Approval Status** (`Proposed`, `Pending Verification`, `Approved`, `Rejected`, `Superseded`)

---

## 2. Change Request Process

Whenever a requirement, architecture, or scope change is needed:
1. Identify the original requirement or baseline decision.
2. Explain clearly why the change is needed.
3. Identify all affected components, documents, and work packages.
4. Evaluate technical, security, privacy, and operational consequences.
5. Estimate additional effort or schedule impact.
6. Identify new or modified risks.
7. Recommend a concrete solution.
8. Request Project Owner approval when the change is material.

**Never** silently alter the approved 8-stage roadmap, verdict model, or technology stack.

---

## 3. MVP Scope Control

Keep the MVP strictly focused on the validated core use case (*"Before you send money or share a code, check it here"*).

Every proposed new feature must be evaluated against:
- **User Value:** Does it directly protect users at the moment of scam decision?
- **Product Necessity:** Is it required for Horizon 1 MVP, or can it wait for Horizon 2/3?
- **Implementation Complexity:** Effort and architectural surface area.
- **Security & Privacy Implications:** New attack surface, PII exposure, or legal risk.
- **Data Availability:** Whether required labelled data or verified intel exists.
- **Operational Cost:** Ongoing compute, storage, moderation, or third-party API costs.
- **Launch Impact:** Effect on Gate `G3`–`G5` timelines.

Features not necessary for the MVP must be recorded as **Deferred (Horizon 2/3)** rather than added ad hoc.

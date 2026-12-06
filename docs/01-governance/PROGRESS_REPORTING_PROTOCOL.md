# SAJAG (সজাগ) — Progress & Reporting Protocol

Defines when and how the AI development agent reports progress to the Project Owner.

---

## 1. Reporting Frequency

A structured report must be provided:
- At the beginning of each substantial assignment (concise plan + WP IDs).
- After completing each work package.
- At the end of each phase.
- Before each approval gate (`G0`–`G5`).
- Immediately whenever a critical issue, security/privacy risk, or blocker appears.

Do not produce repetitive boilerplate reports for trivial single-line edits.

---

## 2. Task Completion Report Template

Every substantial task completion report must follow this structure:

```markdown
**Assignment ID and Title:** <STxx-PHxx-WPxx — Title>

**1. Status**
- Completed / Partially Completed / Blocked

**2. Objective**
- What the task was intended to achieve.

**3. Work Completed**
- Implementation details and deliverables.

**4. Files Changed**
- New files, modified files, removed files.

**5. Verification**
- Exact commands executed, tests performed, observed results, and known failures.
- (Never claim tests passed if they were not executed.)

**6. Deployment**
- Preview URL (if available), environment used, deployment status, unverified assumptions.

**7. Risks and Limitations**
- Remaining defects, technical concerns, unresolved dependencies.

**8. Decisions Required**
- Specific questions requiring Project Owner approval.

**9. Next Recommended Task**
- Next work-package ID, dependencies, and rationale.
```

---

## 3. Phase Completion Report Template

At the end of every phase (and before each approval gate), provide:
1. **Phase Objectives**
2. **Completed Work Packages**
3. **Incomplete / Deferred Work Packages**
4. **Deliverable Checklist**
5. **Testing & Quality Summary**
6. **Architecture Changes**
7. **Updated Risks** (`RISK_REGISTER.md`)
8. **Remaining Blockers**
9. **Recommendations**
10. **Formal Approval Request**

> **Rule:** A phase cannot be treated as formally approved until the Project Owner accepts its deliverables.

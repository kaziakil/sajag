# SAJAG (সজাগ) — Design Validation Report

| Field | Value |
| --- | --- |
| **Document ID** | `PROTO-15` |
| **Status** | Internal Design-Review Baseline (External Usability Testing Pending) |

> [!NOTE]
> No external Bangladeshi participant usability sessions (`UX-20`, `N = 10–12`) have been conducted yet. This report records **internal engineering & design validation** against the 10 Prompt 21 Section 21 review questions.

---

## Internal Validation Assessment (10 Questions)

1. **First-time user understands SAJAG?** Yes — Bangla headline & subheadline immediately state *"টাকা পাঠানোর বা কোড দেওয়ার আগে এখানে যাচাই করুন"* above the fold.
2. **Quickly find checker?** Yes — unified `Message` / `URL` checker sits directly in the homepage hero with zero login gate.
3. **Submit without confusion?** Yes — 1-tap `Paste`, `Clear`, and 4 synthetic sample chips guide first-time users.
4. **Understand each verdict?** Yes — 4 distinct colours, icons, Bangla/English labels, and plain-language reasons.
5. **Understand `No red flags found ≠ Safe`?** Yes — explicit amber warning alert inside `VerdictCard` (`RES-003`) states it is **not** a safety guarantee.
6. **Identify next recommended action?** Yes — numbered `1–3` action box placed beside/below evidence.
7. **Report a suspected scam?** Yes — `/report` is 1 click from header, footer, or `VerdictCard`.
8. **Understand what happens to submitted info?** Yes — inline privacy micro-notice, `/privacy`, and non-auto-publish disclosures on `/report`.
9. **Comfortably switch languages?** Yes — `বাংলা | EN` toggle in sticky header preserves draft text.
10. **Usable on small mobile (`360px`)?** Yes — single-column layout, `44px+` touch targets, `break-all` defanged URLs.

**Next Validation Gate:** Execute `UX-20` moderated usability testing with `N = 10–12` Bangladeshi mobile users before production launch.

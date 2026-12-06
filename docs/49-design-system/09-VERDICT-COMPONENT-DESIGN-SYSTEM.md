# 09 — Verdict Component Design System

**Work Package:** `ST06-PH15-WP01`  
**Implementation:** `src/components/check/VerdictResultCard.tsx`, `src/components/results/ResultDashboard.tsx`, `src/components/ui/badge.tsx`

---

## 1. Four Approved Verdict States

1. **Likely scam (`scam`):** High-contrast crimson text (`#991b1b`) on `#fef2f2` with `#dc2626` border + explicit warning label.
2. **Suspicious (`suspicious`):** Amber-brown text (`#92400e`) on `#fffbeb` with `#d97706` border + caution guidance.
3. **No red flags found (`clear`):** Calm teal (`#0f766e`) on `#f0fdfa` + explicit disclaimer that absence of red flags is **not** a safety guarantee.
4. **Can't tell (`unknown`):** Slate (`#334155`) on `#f1f5f9` explaining insufficient or conflicting evidence.

No unsupported numeric confidence percentages are displayed.

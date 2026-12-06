# SAJAG (সজাগ) — Motion & Interaction Design Guidelines

| Field | Value |
| --- | --- |
| **Document ID** | `BRAND-12` |
| **Status** | Proposed Specification (Pending Owner Approval) |
| **Work Package** | `ST04-PH01-WP03` (Prompt 19) |
| **Implementation Stack** | CSS transitions + `MotionConfig reducedMotion="user"` |

---

## 1. Motion Principles

1. **Purposeful State Communication Only:** Motion confirms taps, opens drawers, or reveals the completed `VerdictCard`—never decorative background loops.
2. **Zero Artificial Progress Theatre:** Never animate fake percentage progress bars (`0% → 99%`) to simulate analysis that is not happening.
3. **Instant Access:** Animations must never delay reading a verdict (`≤ 220ms`).
4. **Reduced Motion:** `prefers-reduced-motion: reduce` disables translate/scale transforms and reduces durations to `0ms`.

---

## 2. Timing & Easing Table

| Interaction | Duration | Easing | Behaviour |
| --- | :---: | --- | --- |
| **Button hover / press** | `120ms` | `ease-out` | Subtle background shade shift; `scale(0.99)` on active |
| **Tab / Locale switch** | `150ms` | `cubic-bezier(0.2, 0, 0, 1)` | Crisp indicator slide; zero layout jump |
| **Accordion / Details** | `180ms` | `cubic-bezier(0.2, 0, 0, 1)` | Smooth height/opacity reveal |
| **Modal / Mobile Drawer** | `220ms` | `cubic-bezier(0.2, 0, 0, 1)` | Fade + `8px` vertical/horizontal slide |
| **Verdict Card Arrival** | `200ms` | `ease-out` | Subtle fade-in (`opacity 0 → 1`); never blocks focus |
| **Copy / Feedback Toast** | `150ms` | `ease-out` | Crisp appear, auto-dismiss `2.5s` |

# Gradual Rollout Plan

1. **Stage 1 — Internal Team:** Production smoke verification on live domain (`DEC-012`).
2. **Stage 2 — Closed Cohort (Phase B, 30–50):** Controlled invitations + usability & verdict comprehension checks.
3. **Stage 3 — Limited Public Web Rollout:** Open web checking (`/check/message`, `/check/url`, `/learn`, `/report`) while monitoring latency, error rate, and moderation queue.
4. **Stage 4 — Android Staged Rollout & Broader Public Access:** `10% -> 25% -> 50% -> 100%` Play Store rollout after preview QA.

Feature controls: ML inference, Screenshot OCR, and Push Notifications remain disabled or fail-safe until explicitly enabled.

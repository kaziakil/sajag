# Public Application Launch Readiness — SAJAG

- **Homepage & Navigation (`/`):** Communicates SAJAG's purpose, message/URL checkers, 4 verdicts, non-guarantee caveats, reporting (`/report`), and awareness (`/learn`).
- **Checker Experience (`/check/message`, `/check/url`, `/results/[id]`):** Input validation, `hasLikelySensitiveSecret` client warning, server redaction, loading/error states, evidence list, and in-result feedback.
- **Trust & Legal Pages:** `/privacy`, `/terms`, `/help`, `/how-it-works`, `/about` pre-rendered in `pnpm build` (`22/22` static pages).
- **Mobile & Low-Bandwidth:** Responsive Tailwind layouts; real-device 3G/low-end Android verification scheduled in Stage B.

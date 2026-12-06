# SAJAG Risk Register (`RISK-001` – `RISK-015` Reconciled)

*(Reconciled with `docs/01-governance/RISK_REGISTER.md` and `v1.0.0-rc.1` @ `86decc9`)*

| Risk ID | Title | Category | L×I (Score) | Priority | Status | Mitigation / Linked Items |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `RISK-001` | Insufficient real-world Bangladeshi scam dataset | AI/ML | 4×4 (16) | **High** | **Mitigation In Progress** | Synthetic benchmarks (`31/31`) pass; Stage B consented corpus pending (`DEP-007`, `ISSUE-005`) |
| `RISK-002` | False positives on legitimate bank/MFS SMS | Detection | 3×5 (15) | **Critical** | **Monitoring** | Conservative 4-verdict policy + holdout MFS tests (`verdict-engine.test.ts`); Stage B audit |
| `RISK-003` | False negatives on novel Banglish/obfuscated scams | Detection | 3×4 (12) | **High** | **Monitoring** | Stratified BN/Banglish/EN evaluation plan (`docs/66-*`); `cant_tell` uncertainty |
| `RISK-004` | Exposure of user-submitted OTP/PIN/NID | Privacy | 3×5 (15) | **Critical** | **Mitigated (Code)** | Client warning (`hasLikelySensitiveSecret`) + server `redactSensitiveTokens()` |
| `RISK-005` | SSRF via unsafe URL fetching | Security | 1×5 (5) | **Critical** | **Mitigated (Design)** | Static/lexical URL analysis only; zero server-side fetch (`ADR-005`) |
| `RISK-006` | Unverified scam reports published as facts | Governance | 2×5 (10) | **Critical** | **Mitigated (Code)** | `pending_review` isolation + `admin` `indicators:publish` RBAC gate |
| `RISK-007` | Inadequate Bangla/Banglish performance | Product | 3×4 (12) | **High** | **Mitigation In Progress** | Synthetic BN/Banglish tests pass; Stage B comprehension check pending (`ISSUE-005`) |
| `RISK-008` | Scope exceeding resources | Schedule | 2×4 (8) | **Moderate** | **Monitoring** | MVP scope lock; ML retraining & file uploads deferred |
| `RISK-009` | Unsustainable third-party infra costs | Financial | 2×3 (6) | **Moderate** | **Monitoring** | Static pre-rendering (`22/22`), cost model (`docs/65-*`), `maxDuration: 15s` |
| `RISK-010` | Delay from external infra/review dependencies | Dependency | 5×4 (20) | **Critical** | **Materialised (`ISSUE-001`..`004`)** | `DEC-012`, `EX-01`, `EX-04`, `EX-05` awaiting owner provisioning/execution |
| `RISK-011` | Bangladesh legal & regulatory uncertainty | Legal | 3×4 (12) | **High** | **Mitigation Planned** | `BANGLADESH_LEGAL_REVIEW_CHECKLIST.md` prepared; awaits `EX-04` (`ISSUE-003`) |
| `RISK-012` | Insufficient post-launch operational capacity | Operational | 3×4 (12) | **High** | **Mitigation Planned** | 8 incident runbooks (`docs/69-*`); live ops staffing pending (`DEP-017`) |
| `RISK-013` | Dataset/community report poisoning | Security | 2×4 (8) | **Moderate** | **Mitigated (Code)** | Provenance checks, rate limiting, `pending_review` moderation |
| `RISK-014` | Competitive overlap with ScamCheck | Product | 2×3 (6) | **Moderate** | **Monitoring** | Complementary Bangla-first positioning (`docs/71-*`, `docs/75-*`) |
| `RISK-015` | Schedule compression on live pilot/launch | Schedule | 3×3 (9) | **Moderate** | **Monitoring** | 4-stage gated rollout (`CONTROLLED-LAUNCH-ROLLOUT-PLAN.md`) |

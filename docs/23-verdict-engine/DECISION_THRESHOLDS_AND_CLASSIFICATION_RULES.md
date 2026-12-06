# Decision Thresholds and Classification Rules

## `policy-1.0.0` Thresholds (`src/server/verdict/policy.ts`)
- **Failure / Insufficient Context:** `analysisStatus !== "completed"` OR `!hasSufficientContext` OR (`failedRuleIds.length > 0 && triggeredRules.length === 0`) -> **`cant_tell`**.
- **Contradictions:** `contradictions.length > 0 && actionableSignals.length <= 1` -> **`cant_tell`**.
- **No Actionable Signals:** `actionableSignals.length === 0` -> **`no_red_flags_found`**.
- **Message `likely_scam`:** `>= 1` (`high`/`critical` severity AND `high` reliability) OR `>= 2` independent (`moderate`+ severity AND `moderate`+ reliability). Otherwise -> **`suspicious`**.
- **URL `likely_scam`:** `>= 2` `high`-severity signals OR (`>= 1` `high` AND `>= 2` `moderate`+ signals). Any single `moderate`/`high` or `SIG-URL-SHORTENER` -> **`suspicious`**.

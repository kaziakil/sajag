# 18 — Detection and ML Monitoring

- Monitor rule failures, ML fallback rate (`mlFallbacks`), verdict distribution, and `cantTellSurgeAlert` (`src/server/operations/telemetry.ts`).
- **Conservative Degradation:** When ML or external intel is unavailable, preserve `Cant't tell` uncertainty rather than silently outputting `No red flags found`.
- **Governance:** Never allow unreviewed auto-retraining or threshold changes in production.

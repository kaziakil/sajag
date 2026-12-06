# Analytics and Observability Integration

`trackResultEvent()` (`src/lib/analytics/events.ts`), `logEvent()` (`src/server/logging/logger.ts`), and `src/server/operations/telemetry.ts` record only non-PII operational metadata (`correlationId`, `inputType`, `verdict`, `decisionOutcome`, `ruleEngineVersion`) — never raw message bodies, raw URLs, OTPs, or PINs.

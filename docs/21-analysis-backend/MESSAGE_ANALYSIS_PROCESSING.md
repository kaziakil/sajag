# Message Analysis Processing

## Pipeline Integration
Message submissions arriving at `POST /api/v1/analyze/message` are validated with `messageAnalysisSchema`, then handed to `orchestrateAnalysis({ inputType: "message", text, clientIdentifier })`.

## Preprocessing Stage (`src/server/preprocessing/pipeline.ts`)
- Normalizes Unicode safely (NFC) while preserving Bangla conjuncts and diacritics.
- Detects script/language mix (`bangla`, `banglish`, `english`, `mixed`).
- Extracts structural signals (URLs, phone-like patterns, MFS/OTP keywords).
- Redacts sensitive digits/tokens (PINs, OTPs, account numbers) before downstream analysis or logging.

## Privacy & Logging
- The orchestrator logs only `correlationId`, `inputType`, `language`, `charLength`, `redactedCount`, and `processingTimeMs`.
- Raw message bodies are never logged or persisted in the current stage.

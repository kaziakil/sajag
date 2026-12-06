# Evidence Generation Implementation

## Structure (`EvidenceItem` in `src/server/detection/types.ts`)
Every triggered rule produces an `EvidenceItem` with:
- `evidenceId` (`crypto.randomUUID()`), `ruleId`, `signalId`, `evidenceCategory`, `ruleVersion`
- `explanationBn` & `explanationEn`: Bangla-first and English plain-language description of what was observed.
- `whyItMattersBn` & `whyItMattersEn`: Why the indicator matters for user safety.
- `limitationBn` & `limitationEn`: Explicit statement of false-positive caveats and why the signal alone is not proof of fraud.
- `matchedPatternCategory`, `nonSensitiveContext`, `severity`, `reliability`, `sourceComponent: "rule_engine"`.

## Credential Safety
Rules evaluate `preprocessed.redactedText` and never echo raw OTPs, PINs, passwords, or sensitive URL parameter values into `EvidenceItem`.

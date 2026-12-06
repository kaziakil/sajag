# SAJAG (সজাগ) — Language & Script Identification

| Field | Value |
| --- | --- |
| **Document ID** | `PREP-05` |
| **File** | `src/server/preprocessing/language.ts` |

---

## Categories & Limitations

- Outputs `bangla`, `english`, `banglish`, `mixed`, or `uncertain` (`< 4` alphabetic characters) alongside `ScriptDistribution` (`bengaliChars`, `latinChars`, `asciiDigits`, `bengaliDigits`, `bengaliRatio`, `latinRatio`).
- Known limitation: very short Latin strings without Banglish vocabulary cues default to `english` or `uncertain`.

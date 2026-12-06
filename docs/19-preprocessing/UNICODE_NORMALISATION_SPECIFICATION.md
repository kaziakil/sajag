# SAJAG (সজাগ) — Unicode Normalisation Specification

| Field | Value |
| --- | --- |
| **Document ID** | `PREP-02` |
| **File** | `src/server/preprocessing/unicode.ts` |

---

## Strategy

- Counts `zeroWidthSpaceCount` (`\u200B`, `\uFEFF`), `zwjZwnjCount` (`\u200C`, `\u200D`), and `nonBreakingSpaceCount` (`\u00A0`) **before** normalising.
- Normalises NBSP (`\u00A0`) to standard space and applies `NFC` Unicode normalisation while **preserving** Bangla conjunct joiners (`ZWJ`/`ZWNJ`), vowel signs, repeated punctuation, and Bangla numerals (`০-৯`).

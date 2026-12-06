# SAJAG (সজাগ) — URL & Entity Extraction

| Field | Value |
| --- | --- |
| **Document ID** | `PREP-09` |

---

## Entity Extraction

- Extracts standard `http/https` URLs (defanged via `defangDisplayUrl`) and obfuscated `hxxp://` or `[.]` URLs (`wasObfuscated: true`) **without** fetching or visiting any URL.
- Extracts `phoneLikeCount`, `emailCount`, `currencyMentions` (`Tk`, `BDT`, `৳`, `টাকা`), and `brandReferences` (`bKash`, `Nagad`, `Rocket`, `Upay`, `Government/Customs`).

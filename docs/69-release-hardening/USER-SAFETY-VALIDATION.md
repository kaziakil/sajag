# User Safety Validation — SAJAG (`v1.0.0-rc.1`)

Verified against existing implementation and automated tests (`verdict-engine.test.ts`, `results-experience.test.tsx`, `security-hardening.test.ts`):
1. SAJAG **never** guarantees a message or URL is safe (`"No red flags found"` explicitly carries non-guarantee caveats).
2. `"Can't tell"` (`cant_tell`) is used when evidence is insufficient or contradictory; failed processing never returns a reassuring verdict.
3. High-impact public intelligence requires `moderator` verification + `admin` publication (`indicators:publish`).
4. Users are warned **not** to share OTPs, PINs, passwords, or NIDs (`hasLikelySensitiveSecret`) and server redaction scrubs detected secrets (`redactSensitiveTokens`).
5. Users can submit corrections (`/intelligence/correction`, `/api/v1/feedback`) and report scams (`/report`) without victim-blaming language.

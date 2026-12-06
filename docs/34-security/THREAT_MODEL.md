# Threat Model (STRIDE Methodology)

## 1. Threat Actors
- Opportunistic scammers probing detection thresholds or attempting evasion.
- Coordinated false reporters attempting to poison public threat intelligence with benign/competitor phone numbers or domains.
- External attackers targeting SSRF, XSS, SQLi, IDOR, or credential stuffing.
- Compromised or malicious insider moderators attempting unauthorised publication.

## 2. Critical Attack Surfaces & STRIDE Mapping
- **Spoofing:** Account takeover, admin impersonation -> Mitigated via Better Auth, `mfaVerified` checks, `expo-secure-store`.
- **Tampering:** Malicious URL/SSRF, ML dataset poisoning, unauthorised indicator edits -> Mitigated via Zod schemas, private-IP blocking, separation of duties.
- **Repudiation:** Unattributed moderation or publication -> Mitigated via immutable admin audit logs.
- **Information Disclosure:** Cross-user IDOR, OTPs in logs, public caching of private data -> Mitigated via `ownerUserId` checks, `pii-redactor.ts`, `Cache-Control: no-store`.
- **Denial of Service:** Oversized payloads, repeated submissions -> Mitigated via 2,000-char message / 2,048-char URL limits, `Idempotency-Key`, and Redis rate limiting (pending `DEC-012`).
- **Elevation of Privilege:** Moderator approving own publication or accessing `users:manage` -> Mitigated via `assertAdminPermission` and separation-of-duties enforcement.

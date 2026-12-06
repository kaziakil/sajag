# URL Detection Rules

## Implemented Rules (`src/server/detection/rules-url.ts`)
1. `URL-IP-001` (`SIG-URL-IP-HOST`): Raw IPv4/IPv6 hostname (`high` / `high`).
2. `URL-IDN-001` (`SIG-URL-IDN-PUNYCODE`): `xn--` Punycode or mixed-script hostname (`high` / `moderate`).
3. `URL-LOOK-001` (`SIG-URL-LOOKALIKE`): Exact domain-label match for `bkash`, `nagad`, `rocket`, `dutchbangla`, `bracbank`, `sonalibank`, `citybank` outside official root domains (`high` / `moderate`).
4. `URL-CRED-001` (`SIG-URL-CRED-PATH`): Login/verify/OTP/PIN path keywords or sensitive query keys (`moderate` / `moderate`).
5. `URL-SHORT-001` (`SIG-URL-SHORTENER`): Known shortener hostname (`low` / `high`).
6. `URL-OBF-001` (`SIG-URL-OBFUSCATION`): 2+ structural anomalies among >=3 subdomains, unusual port, or percent-encoding (`moderate` / `low`).
7. `URL-REDIR-001` (`SIG-URL-REDIRECT-PARAM`): Redirect/next/target query parameter (`low` / `low`).
8. `URL-HTTP-001` (`SIG-URL-UNENCRYPTED`): Plain `http://` scheme (`informational` / `high`).

## Zero-Fetch Guarantee
All 8 rules operate strictly on `PreprocessedUrl` static features; no DNS lookup, HTTP request, or redirect following occurs.

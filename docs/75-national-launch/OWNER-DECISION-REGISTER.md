# Owner Decision Register — National Launch (`ST06-PH41-WP01`)

| Decision ID | Decision Required | Recommended Option | Dependencies |
| :--- | :--- | :--- | :--- |
| **`DEC-012`** | Provision Neon (`sin1`), Upstash (`sin1`), Vercel (`sin1`), Sentry, Resend | **Approve & Provision immediately** | Owner cloud accounts |
| **`EX-01`** | Configure official production domain & DNSSEC/TLS | **Approve** | Domain registrar |
| **`EX-04`** | Complete Bangladesh legal review of `/privacy`, `/terms`, intel disclaimers | **Approve & Execute** | Qualified BD counsel |
| **`EX-05`** | Execute independent penetration test against `DEC-012` staging | **Approve & Execute** | `DEC-012` staging |
| **`Gate E`** | Authorize Stage B Closed Alpha (`10–20` participants) | **Approve after `DEC-012` + `EX-04/05`** | Stage A pass |
| **`Gate G4`** | Authorize public launch date, scope, messaging, social calendar & budget | **Hold until Stage B passes** | All gates above |

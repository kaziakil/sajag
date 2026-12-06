# Owner Decision Register — SAJAG (Post-Sprint 27)

| Decision ID | Decision Required | Recommendation | Dependencies | Consequence of Delay |
| :--- | :--- | :--- | :--- | :--- |
| **`DEC-012`** | Provision Neon (`sin1`), Upstash (`sin1`), Vercel Staging/Prod (`sin1`), Sentry, Resend | **Approve & Provision** | Owner cloud accounts | Live Stage A, restore drill & sandbox hosting remain blocked |
| **`EX-01`/`04`/`05`** | Configure domain, Bangladesh legal review (`EX-04`), external pentest (`EX-05`) | **Approve & Execute** | `DEC-012` staging | External Stage B pilot & partner DPAs remain blocked |
| **`Gate E`** | Authorize Stage B Closed Alpha (`10–20` individual participants) | **Approve after `DEC-012` + `EX-04/05`** | Stage A live pass | Zero real-world Bangla/Banglish field evidence |
| **`INST-01`** | Authorize structured partner discovery & Branch A sandbox pilot | **Hold until Stage B runs** | `DEC-012` + `EX-04` | Commercial assumptions remain unvalidated |
| **`PROD-01`** | Authorize public production launch (`Gate G4`) & institutional billing | **Hold** | All above gates | Premature launch risk |

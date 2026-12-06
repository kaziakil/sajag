# Language-Stratified Evaluation — SAJAG

| Language / Script | Synthetic Benchmark Status | Key Field Risks to Measure in Stage B/C |
| :--- | :--- | :--- |
| **Bangla (`bn`)** | Passed in `pilot-benchmark.test.ts` & `release-candidate-benchmark.test.ts` | Regional vocabulary, bank/MFS terminology comprehension, `has/chandrabindu` variants |
| **Banglish (Latin-script Bangla)** | Passed in synthetic tests | High informal spelling variance (`apnar`/`apnr`, `taka`/`tk`, `block`/`blok`) |
| **English (`en`)** | Passed in synthetic tests | Subtle corporate/job-offer phishing without obvious urgency keywords |
| **Mixed-Language (`bn` + `en`)** | Passed in `release-candidate-benchmark.test.ts` | English MFS/brand names embedded inside Bangla sentences |

- **Limitation:** Real-world subgroup metrics remain **unmeasured** until Stage B/C gathers consented samples across all four strata.

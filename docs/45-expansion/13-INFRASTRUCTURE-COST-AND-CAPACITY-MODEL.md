# 13 — Infrastructure Cost and Capacity Model (Non-Linear Scaling Scenarios)

| MAU Scenario | Est. Monthly Checks (10/user) | Infra Architecture | Est. Monthly Infra (BDT / USD Eq.) | Primary Bottleneck |
|---|---|---|---|---|
| **1,000 MAU** | 10,000 | Vercel + Neon Launch + Upstash | ~BDT 6,000 (`\$50`) | Rate limiting & cold starts |
| **10,000 MAU** | 100,000 | Vercel Pro + Neon + Upstash | ~BDT 18,000 (`\$150`) | DB writes & moderation queue |
| **100,000 MAU** | 1,000,000 | Vercel + Neon Scale + Upstash + ML worker | ~BDT 96,000 (`\$800`) | ML inference & Redis throughput |
| **1,000,000 MAU** | 10,000,000 | Dedicated compute/ML + Read replica + Caching | ~BDT 480,000+ (`\$4,000+`) | Moderation staffing & viral spikes |

*(Modelling assumptions at 120 BDT/USD — not growth forecasts or vendor quotes.)*

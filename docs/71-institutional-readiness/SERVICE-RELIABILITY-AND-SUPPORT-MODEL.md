# Service Reliability and Support Model — SAJAG

> [!IMPORTANT]
> SAJAG must **not** promise 99.99% enterprise SLAs or 24/7 live support without dedicated staffing, 24/7 on-call rotation, and `DEC-012` multi-region/monitored infrastructure.

## Realistic Pilot-Stage Service Model (Proposed)
- **Support Hours:** Business hours (Bangladesh Standard Time, Sun–Thu) for standard partner/user tickets; P0 emergency pause contact for active pilot incidents.
- **Proposed Indicators:** API availability (`99.5%` pilot target), analysis p95 latency (`< 2.5s` target), incident acknowledgement (`< 4h` business hours / `< 1h` P0 target).
- **Maintenance Windows:** Announced 48h in advance with zero silent schema breakage.

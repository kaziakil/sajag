# Evidence Fusion Strategy (`fusion-1.0.0`)

## Strategy (`src/server/fusion/engine.ts`)
1. Preserves deduplicated rule evidence.
2. Augments URL checks with verified threat-intelligence matches (`SIG-INTEL-VERIFIED-MATCH`).
3. Records explicit contradictions when ML and rules diverge.
4. Propagates `analysisStatus` (`completed` | `incomplete` | `failed`) into `assessVerdict`.

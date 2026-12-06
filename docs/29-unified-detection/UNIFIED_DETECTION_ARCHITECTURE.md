# Unified Detection Architecture — SAJAG

## Overview
SAJAG's unified detection orchestrator (`src/server/fusion/engine.ts`, `fusion-1.0.0`) connects Preprocessing (`preproc-1.0.0` / `url-preproc-1.0.0`), Rule-Based Detection (`rules-1.0.0`), Verified Threat Intelligence (`intel-1.0.0`), fail-safe ML Classification (`ml-feat-1.0.0`), and the 4-tier Verdict Engine (`policy-1.0.0`) through a single deterministic orchestration point (`orchestrateAnalysis`).

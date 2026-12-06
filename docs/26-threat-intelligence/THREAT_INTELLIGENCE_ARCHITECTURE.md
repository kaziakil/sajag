# Threat Intelligence Architecture — SAJAG

## Overview
SAJAG's threat intelligence domain (`src/server/intelligence/`, `intel-1.0.0`) enforces strict separation between user-submitted reports (`scam_reports`), internal intelligence candidates (`candidate`), verified indicators (`verified`/`published`), and public advisories (`/intelligence`).

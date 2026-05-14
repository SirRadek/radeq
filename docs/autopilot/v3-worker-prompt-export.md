# Autopilot V3 Worker Prompt Export

Date: 2026-05-14

The canonical prompt registry now lives in `src/data/autopilot/agents.ts`; `src/lib/autopilot/prompts.ts` renders the copy-ready text shown on `/autopilot`.

Rules enforced by the registry:

- Workers must separate facts, assumptions, risks, and recommendations.
- Workers must cite exact local files or current docs for factual claims.
- Workers must not implement code unless the supervisor explicitly assigns `WRITE_ALLOWED` scope.
- Gemini Critic is advisory only and receives redacted aliases, not secrets or private local paths.
- Verification evidence is required before completion claims.

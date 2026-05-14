# Autopilot V3 Execution Engine Options

Date: 2026-05-14

Decision for v3 MVP: do not add an autonomous execution runtime yet. The dashboard must first stabilize task intake, prompt handoffs, provider policy, and verification gates.

## Options

| Option | Fit | Current Decision | Reason |
| --- | --- | --- | --- |
| Local Codex workflow | Strong for supervised local implementation | Keep using manually | The current workspace already supports tests, browser checks, commits, and user review. |
| GitHub Actions | Good for CI and scheduled checks | Phase 2 candidate | Useful after branch/PR workflow is stable. Not an interactive supervisor. |
| Cloudflare Workflows / Agents | Good for stateful cloud execution | Research later | Requires credentials, runtime design, durable state, security review, and docs recheck. |
| Vercel Workflow DevKit | Interesting for durable web workflows | Research later | Treat as experimental until current API signatures and platform fit are verified again. |

## Phase 2 Trigger

Add a durable runtime only after:

- `/autopilot` has stable typed task, prompt, provider, and verification contracts.
- Remote mutation boundaries are approved.
- Secrets and account binding policy is documented.
- Current Cloudflare/Vercel/GitHub docs are rechecked.
- Security review signs off on state, credentials, and audit logging.

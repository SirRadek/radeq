# Autopilot V3 Inventory Refresh

Date: 2026-05-14

The `/autopilot` page is read-only in the v3 MVP. It uses typed seed data in `src/data/autopilot/projects.ts` and must not call GitHub, Cloudflare, or deployment APIs from the browser.

## Manual Refresh Commands

Run these only when refreshing the typed seed data intentionally:

```powershell
gh repo list --limit 50
gh issue list --repo OWNER/REPO --limit 20
gh pr list --repo OWNER/REPO --limit 20
```

## Rules

- Review connector or CLI output before updating seed data.
- Redact private repository details before sending anything to external models.
- Keep credentials, tokens, account IDs, and private issue bodies out of the public UI.
- Update `src/data/autopilot/projects.ts` by hand after review.
- Run `npm run test`, `npm run typecheck`, and `npm run build` after registry changes.

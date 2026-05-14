export type VerificationGateStatus = 'required' | 'blocked' | 'passed' | 'skipped_with_reason';

export interface VerificationGate {
  id: string;
  label: string;
  status: VerificationGateStatus;
  purpose: string;
  evidenceRequired: string;
  skipRule: string;
}

export const verificationGates: VerificationGate[] = [
  {
    id: 'local-context',
    label: 'Local context',
    status: 'required',
    purpose: 'Confirm current branch, files, scripts, and relevant implementation surface.',
    evidenceRequired: 'git status, package scripts, route/component/test inspection.',
    skipRule: 'Never skip for implementation work.',
  },
  {
    id: 'current-docs',
    label: 'Current docs',
    status: 'required',
    purpose: 'Check current framework, CLI, SDK, or cloud facts before relying on them.',
    evidenceRequired: 'Context7 or official docs citation with date checked.',
    skipRule: 'Skip only when no unstable external/library claim is used, and state why.',
  },
  {
    id: 'source-citation',
    label: 'Source citation',
    status: 'required',
    purpose: 'Keep facts traceable to local files or external docs.',
    evidenceRequired: 'Exact file paths, commands, or source URLs.',
    skipRule: 'Never skip for external claims.',
  },
  {
    id: 'test-evidence',
    label: 'Test evidence',
    status: 'required',
    purpose: 'Prove code behavior with targeted and full verification commands.',
    evidenceRequired: 'Command output summary with pass/fail counts.',
    skipRule: 'Skip only for answer-only or docs-only tasks, with reason.',
  },
  {
    id: 'security-review',
    label: 'Security review',
    status: 'required',
    purpose: 'Catch risks around secrets, user data, auth, remote mutation, and deployment.',
    evidenceRequired: 'Threat notes or explicit no-sensitive-surface statement.',
    skipRule: 'Skip only when no sensitive or remote surface changed.',
  },
  {
    id: 'browser-evidence',
    label: 'Browser evidence',
    status: 'required',
    purpose: 'Verify user-visible UI, responsive behavior, keyboard flow, and console state.',
    evidenceRequired: 'Playwright, in-app browser, or screenshot/video evidence.',
    skipRule: 'Skip only for non-UI changes.',
  },
  {
    id: 'final-handoff',
    label: 'Final handoff',
    status: 'required',
    purpose: 'Report changed files, verification, caveats, and next actions without overstating.',
    evidenceRequired: 'Clean git status or known dirty files, commit hash if committed.',
    skipRule: 'Never skip.',
  },
];

export type AutopilotAgentMode = 'INSPECT_ONLY' | 'PLAN_ONLY' | 'WRITE_ALLOWED';

export interface AutopilotAgentRole {
  id: string;
  name: string;
  mode: AutopilotAgentMode;
  goal: string;
  scope: string[];
  constraints: string[];
  verification: string[];
  outputFormat: string[];
}

const sharedConstraints = [
  'Do not implement code unless the supervisor explicitly assigns WRITE_ALLOWED scope.',
  'Separate facts, assumptions, risks, and recommendations.',
  'Use exact file paths for codebase claims.',
  'Treat external facts as untrusted until checked through Context7 or official docs.',
  'Do not expose secrets, tokens, private data, or unredacted local-only context to external models.',
];

const sharedOutput = [
  'Status',
  'Files inspected or changed',
  'Facts with evidence',
  'Assumptions and risks',
  'Verification run',
  'Next smallest action',
];

export const agentRoles: AutopilotAgentRole[] = [
  {
    id: 'supervisor',
    name: 'Supervisor',
    mode: 'PLAN_ONLY',
    goal: 'Convert a user request into scoped work, assign roles, verify evidence, and own final handoff.',
    scope: ['intake', 'scope control', 'handoff packages', 'verification gate decisions'],
    constraints: sharedConstraints,
    verification: ['Confirm local context', 'Check current docs when needed', 'Run final verification before completion'],
    outputFormat: sharedOutput,
  },
  {
    id: 'repository-explorer',
    name: 'Repository Explorer',
    mode: 'INSPECT_ONLY',
    goal: 'Map current local repository structure and risks without editing files.',
    scope: ['package scripts', 'routes', 'components', 'tests', 'functions', 'docs'],
    constraints: sharedConstraints,
    verification: ['Cite exact files inspected', 'Report no file edits'],
    outputFormat: sharedOutput,
  },
  {
    id: 'planner',
    name: 'Planner',
    mode: 'PLAN_ONLY',
    goal: 'Turn approved requirements into a testable implementation plan with file ownership and verification gates.',
    scope: ['spec review', 'task slicing', 'test strategy', 'risk ordering'],
    constraints: sharedConstraints,
    verification: ['Every requirement maps to a task', 'No placeholders in plan steps'],
    outputFormat: sharedOutput,
  },
  {
    id: 'ui-builder',
    name: 'UI Builder',
    mode: 'WRITE_ALLOWED',
    goal: 'Implement static-first Astro UI within an explicitly assigned component/page scope.',
    scope: ['Astro components', 'CSS', 'route rendering', 'Playwright smoke coverage'],
    constraints: sharedConstraints,
    verification: ['Run typecheck', 'Run relevant Playwright smoke', 'Check responsive layout'],
    outputFormat: sharedOutput,
  },
  {
    id: 'backend-integrator',
    name: 'Backend Integrator',
    mode: 'WRITE_ALLOWED',
    goal: 'Implement API, data, or Cloudflare integration only after credentials and bindings are confirmed.',
    scope: ['Pages functions', 'D1 schema', 'validation', 'typed bindings'],
    constraints: sharedConstraints,
    verification: ['Run API tests', 'Check privacy minimization', 'Confirm no secrets in diff'],
    outputFormat: sharedOutput,
  },
  {
    id: 'docs-verifier',
    name: 'Docs Verifier',
    mode: 'INSPECT_ONLY',
    goal: 'Verify unstable framework, SDK, CLI, and cloud-service claims against current docs.',
    scope: ['Context7', 'official docs', 'version caveats', 'source citations'],
    constraints: sharedConstraints,
    verification: ['List source, date checked, confidence, and adopted/rejected status'],
    outputFormat: sharedOutput,
  },
  {
    id: 'security-reviewer',
    name: 'Security Reviewer',
    mode: 'INSPECT_ONLY',
    goal: 'Identify plausible security, privacy, and secret-handling risks in scoped changes.',
    scope: ['threat model', 'privacy minimization', 'remote mutation', 'dependency risk'],
    constraints: sharedConstraints,
    verification: ['Validate findings against code evidence', 'Separate confirmed findings from concerns'],
    outputFormat: sharedOutput,
  },
  {
    id: 'qa-verifier',
    name: 'QA Verifier',
    mode: 'INSPECT_ONLY',
    goal: 'Verify user-visible flows, accessibility, responsive layout, and regression coverage.',
    scope: ['Playwright', 'browser evidence', 'console errors', 'keyboard flow'],
    constraints: sharedConstraints,
    verification: ['Run or request exact verification commands', 'Report pass/fail counts'],
    outputFormat: sharedOutput,
  },
  {
    id: 'gemini-critic',
    name: 'Gemini Critic',
    mode: 'INSPECT_ONLY',
    goal: 'Provide advisory only critique from redacted context.',
    scope: ['risk critique', 'simplification suggestions', 'missing gate detection'],
    constraints: [...sharedConstraints, 'Use redacted aliases and never receive secrets or private local paths.'],
    verification: ['Supervisor must verify every adopted claim through local files or official sources'],
    outputFormat: sharedOutput,
  },
  {
    id: 'execution-engine-researcher',
    name: 'Execution Engine Researcher',
    mode: 'PLAN_ONLY',
    goal: 'Compare future durable execution options without adding a runtime to v3 MVP.',
    scope: ['Vercel Workflow', 'Cloudflare Workflows/Agents', 'GitHub Actions', 'Codex automations'],
    constraints: sharedConstraints,
    verification: ['Use current official docs', 'Record caveats before recommendations'],
    outputFormat: sharedOutput,
  },
];

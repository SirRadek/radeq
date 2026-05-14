export type AutopilotPriority = 'P0' | 'P1' | 'P2' | 'P3' | 'P4';
export type AutopilotProjectSource = 'local' | 'github' | 'deployment';
export type AutopilotProjectStatus = 'active' | 'watch' | 'blocked' | 'future';

export interface AutopilotProject {
  id: string;
  name: string;
  source: AutopilotProjectSource;
  priority: AutopilotPriority;
  status: AutopilotProjectStatus;
  summary: string;
  nextAction: string;
  evidence: string;
  tags: string[];
  localPath?: string;
  repository?: string;
  deploymentUrl?: string;
}

export const autopilotProjects: AutopilotProject[] = [
  {
    id: 'radeq-v2-local',
    name: 'Radeq.cz v2 local workspace',
    source: 'local',
    priority: 'P1',
    status: 'active',
    summary: 'Astro/React/Tailwind site with website examples, lead capture, static demo routes, and smoke coverage.',
    nextAction: 'Keep build, tests, and browser smoke green before any deployment handoff.',
    evidence: 'Local Git branch codex/v2-autopilot-correction and package scripts in package.json.',
    tags: ['astro', 'frontend', 'cloudflare-pages'],
    localPath: 'C:\\Users\\sirok\\Documents\\Autopilot-v2',
  },
  {
    id: 'sirradek-radeq',
    name: 'sirradek/radeq',
    source: 'github',
    priority: 'P2',
    status: 'watch',
    summary: 'GitHub repository target referenced by the user for Radeq project work.',
    nextAction: 'Refresh repository state with GitHub CLI or connector before opening a PR or mutating remote state.',
    evidence: 'User-provided repository name in the active workstream.',
    tags: ['github', 'handoff', 'review'],
    repository: 'sirradek/radeq',
  },
  {
    id: 'radeq-cloudflare-pages',
    name: 'Radeq.cz Cloudflare Pages',
    source: 'deployment',
    priority: 'P1',
    status: 'watch',
    summary: 'Deployment target for the public Radeq.cz preview and static site output.',
    nextAction: 'Deploy only after credentials, project binding, and branch target are confirmed.',
    evidence: 'docs/autopilot/cloudflare-pages.md documents Astro build command and dist output.',
    tags: ['deployment', 'cloudflare', 'preview'],
    deploymentUrl: 'https://v2.radeq-cz.pages.dev/',
  },
  {
    id: 'lead-capture-function',
    name: 'Lead capture Pages function',
    source: 'local',
    priority: 'P2',
    status: 'active',
    summary: 'Cloudflare Pages function and D1 schema for storing contact terminal requests.',
    nextAction: 'Keep privacy minimization and validation tests in the verification gate before expanding analytics.',
    evidence: 'functions/api/leads.ts and tests/cloudflare-leads-integration.test.ts.',
    tags: ['cloudflare', 'd1', 'security'],
    localPath: 'C:\\Users\\sirok\\Documents\\Autopilot-v2\\functions\\api\\leads.ts',
  },
];

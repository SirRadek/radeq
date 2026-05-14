export type AutopilotSkillCategory =
  | 'process'
  | 'platform'
  | 'security'
  | 'docs'
  | 'model-provider'
  | 'compression';

export interface AutopilotSkill {
  id: string;
  name: string;
  category: AutopilotSkillCategory;
  purpose: string;
  useWhen: string;
  limitation: string;
}

export const skillRegistry: AutopilotSkill[] = [
  {
    id: 'superpowers',
    name: 'Superpowers',
    category: 'process',
    purpose: 'Planning, TDD, verification, and structured development flow.',
    useWhen: 'A request needs a spec, plan, debugging discipline, or branch finishing flow.',
    limitation: 'Skills guide local process; they do not replace test evidence.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'platform',
    purpose: 'Repository, issue, pull request, and CI inspection.',
    useWhen: 'Remote state must be read or a PR handoff is explicitly requested.',
    limitation: 'No remote mutation without explicit approval and fresh remote context.',
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare',
    category: 'platform',
    purpose: 'Pages, Workers, D1, KV, R2, and deployment guidance.',
    useWhen: 'A Pages deploy, Worker, D1 binding, or Cloudflare runtime decision is in scope.',
    limitation: 'Credentials and project bindings must be confirmed before deploy commands.',
  },
  {
    id: 'codex-security',
    name: 'Codex Security',
    category: 'security',
    purpose: 'Threat modeling, finding discovery, validation, and secure fix review.',
    useWhen: 'Secrets, user data, auth, lead capture, APIs, or remote mutation are involved.',
    limitation: 'Security review still needs source evidence and reproductions.',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'platform',
    purpose: 'Vercel deployment, workflow, AI SDK, and web app guidance.',
    useWhen: 'Vercel-hosted deployments, durable workflows, or Vercel-specific APIs are considered.',
    limitation: 'Workflow runtime stays phase 2 until current API signatures are rechecked.',
  },
  {
    id: 'context7',
    name: 'Context7',
    category: 'docs',
    purpose: 'Current docs lookup for frameworks, SDKs, cloud services, and CLI behavior.',
    useWhen: 'Implementation depends on up-to-date Astro, Cloudflare, Vercel, React, or SDK facts.',
    limitation: 'Docs are source input, not proof that local code works.',
  },
  {
    id: 'gemini-cli',
    name: 'Gemini CLI',
    category: 'model-provider',
    purpose: 'External advisory critique with redacted context.',
    useWhen: 'A second-model critique can find missing risks or simplifications.',
    limitation: 'Advisory only; output must be verified locally or through official sources.',
  },
  {
    id: 'caveman',
    name: 'Caveman',
    category: 'compression',
    purpose: 'Ultra-compressed communication mode for short status and handoff notes.',
    useWhen: 'The team wants terse updates without losing technical accuracy.',
    limitation: 'Should not remove required evidence, commands, or risk notes.',
  },
];

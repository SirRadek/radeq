export interface ProviderPolicy {
  id: string;
  name: string;
  role: 'primary' | 'critic' | 'fallback' | 'local';
  modelSelection: string;
  allowedUse: string[];
  restrictions: string[];
}

export const providerPolicies: ProviderPolicy[] = [
  {
    id: 'openai',
    name: 'OpenAI / Codex',
    role: 'primary',
    modelSelection: 'Use the active Codex model unless the user explicitly asks for a different one.',
    allowedUse: ['supervision', 'implementation', 'test repair', 'code review'],
    restrictions: ['No completion claim without local verification evidence.'],
  },
  {
    id: 'gemini-cli',
    name: 'Gemini CLI',
    role: 'critic',
    modelSelection: 'Use CLI auto/default model unless a current docs check confirms a specific model exists.',
    allowedUse: ['advisory critique', 'risk review', 'alternative suggestions'],
    restrictions: ['Redacted context only.', 'Never a source of truth.', 'No secrets or private local paths.'],
  },
  {
    id: 'context7',
    name: 'Context7 docs',
    role: 'fallback',
    modelSelection: 'Resolve library ID first, then query current docs for the concrete implementation claim.',
    allowedUse: ['framework docs', 'SDK docs', 'cloud docs', 'CLI behavior'],
    restrictions: ['Docs do not prove local code works; still run local verification.'],
  },
  {
    id: 'local-cli',
    name: 'Local CLI tools',
    role: 'local',
    modelSelection: 'Use project-local scripts and installed CLIs from the current workspace.',
    allowedUse: ['tests', 'build', 'typecheck', 'browser smoke', 'git status'],
    restrictions: ['No destructive git or filesystem actions without explicit approval.'],
  },
];

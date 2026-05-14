import type { AutopilotAgentRole } from '../../data/autopilot/agents';

export function assembleAgentPrompt(role: AutopilotAgentRole): string {
  return [
    `Role: ${role.name}`,
    '',
    `Mode: ${role.mode}`,
    '',
    `Goal: ${role.goal}`,
    '',
    `Scope:\n${formatList(role.scope)}`,
    '',
    `Constraints:\n${formatList(role.constraints)}`,
    '',
    `Verification:\n${formatList(role.verification)}`,
    '',
    `Output format:\n${formatList(role.outputFormat)}`,
    '',
    'Hallucination control:',
    '- Separate facts, assumptions, risks, and recommendations.',
    '- Cite exact local files or current docs for factual claims.',
    '- Do not implement code unless the supervisor explicitly assigns WRITE_ALLOWED scope.',
  ].join('\n');
}

export function buildPromptPackMarkdown(roles: AutopilotAgentRole[]): string {
  const sections = roles.map((role) => [`## ${role.name}`, '', '```text', assembleAgentPrompt(role), '```'].join('\n'));

  return ['# Autopilot V3 Worker Prompt Pack', '', ...sections].join('\n\n');
}

function formatList(items: string[]): string {
  return items.map((item) => `- ${item}`).join('\n');
}

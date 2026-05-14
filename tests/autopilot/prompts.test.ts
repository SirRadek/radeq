import { describe, expect, it } from 'vitest';
import { agentRoles } from '../../src/data/autopilot/agents';
import { assembleAgentPrompt, buildPromptPackMarkdown } from '../../src/lib/autopilot/prompts';

describe('autopilot prompt assembly', () => {
  it('assembles every role prompt with required control sections', () => {
    for (const role of agentRoles) {
      const prompt = assembleAgentPrompt(role);

      expect(prompt).toContain(`Role: ${role.name}`);
      expect(prompt).toContain('Goal:');
      expect(prompt).toContain('Scope:');
      expect(prompt).toContain('Constraints:');
      expect(prompt).toContain('Verification:');
      expect(prompt).toContain('Output format:');
      expect(prompt).toContain('Separate facts, assumptions, risks, and recommendations.');
      expect(prompt).toContain('Do not implement code unless the supervisor explicitly assigns WRITE_ALLOWED scope.');
    }
  });

  it('keeps Gemini critic advisory and redacted by default', () => {
    const geminiRole = agentRoles.find((role) => role.id === 'gemini-critic');
    expect(geminiRole).toBeDefined();

    const prompt = assembleAgentPrompt(geminiRole!);

    expect(prompt).toContain('advisory only');
    expect(prompt).toContain('Use redacted aliases');
    expect(prompt).not.toContain('C:\\Users\\sirok');
  });

  it('exports a markdown prompt pack from the same role registry', () => {
    const markdown = buildPromptPackMarkdown(agentRoles);

    expect(markdown).toContain('# Autopilot V3 Worker Prompt Pack');
    expect(markdown).toContain('## Supervisor');
    expect(markdown).toContain('## Gemini Critic');
    expect(markdown.match(/```text/g)?.length).toBe(agentRoles.length);
  });
});

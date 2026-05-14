import { describe, expect, it } from 'vitest';
import { agentRoles } from '../../src/data/autopilot/agents';
import { providerPolicies } from '../../src/data/autopilot/providers';
import { autopilotProjects } from '../../src/data/autopilot/projects';
import { skillRegistry } from '../../src/data/autopilot/skills';
import { verificationGates } from '../../src/data/autopilot/verification';
import {
  groupProjectsByPriority,
  groupProjectsBySource,
  groupSkillsByCategory,
  summarizeInventory,
} from '../../src/lib/autopilot/inventory';

describe('autopilot inventory contracts', () => {
  it('groups projects by source and priority', () => {
    const bySource = groupProjectsBySource(autopilotProjects);
    const byPriority = groupProjectsByPriority(autopilotProjects);

    expect(bySource.local.map((project) => project.id)).toContain('radeq-v2-local');
    expect(bySource.github.map((project) => project.id)).toContain('sirradek-radeq');
    expect(bySource.deployment.map((project) => project.id)).toContain('radeq-cloudflare-pages');
    expect(byPriority.P1.length).toBeGreaterThan(0);
    expect(byPriority.P2.length).toBeGreaterThan(0);
  });

  it('groups skill coverage by operating category', () => {
    const byCategory = groupSkillsByCategory(skillRegistry);

    expect(byCategory.process.map((skill) => skill.name)).toContain('Superpowers');
    expect(byCategory.platform.map((skill) => skill.name)).toContain('GitHub');
    expect(byCategory.security.map((skill) => skill.name)).toContain('Codex Security');
    expect(byCategory.docs.map((skill) => skill.name)).toContain('Context7');
    expect(byCategory['model-provider'].map((skill) => skill.name)).toContain('Gemini CLI');
    expect(byCategory.compression.map((skill) => skill.name)).toContain('Caveman');
  });

  it('keeps providers configurable and avoids a hard Qwen dependency', () => {
    const providerText = JSON.stringify(providerPolicies).toLowerCase();

    expect(providerPolicies.map((provider) => provider.id)).toEqual(
      expect.arrayContaining(['openai', 'gemini-cli', 'local-cli']),
    );
    expect(providerText).not.toContain('qwen');
  });

  it('defines agent roles and verification gates for supervised handoffs', () => {
    expect(agentRoles.map((role) => role.id)).toEqual(
      expect.arrayContaining(['supervisor', 'repository-explorer', 'gemini-critic', 'qa-verifier']),
    );
    expect(verificationGates.map((gate) => gate.id)).toEqual(
      expect.arrayContaining([
        'local-context',
        'current-docs',
        'source-citation',
        'test-evidence',
        'security-review',
        'browser-evidence',
        'final-handoff',
      ]),
    );
    expect(verificationGates.every((gate) => gate.status)).toBe(true);
  });

  it('summarizes inventory without live API calls', () => {
    const summary = summarizeInventory({
      projects: autopilotProjects,
      skills: skillRegistry,
      agents: agentRoles,
      gates: verificationGates,
    });

    expect(summary.projectCount).toBe(autopilotProjects.length);
    expect(summary.skillCount).toBe(skillRegistry.length);
    expect(summary.agentCount).toBe(agentRoles.length);
    expect(summary.requiredGateCount).toBeGreaterThan(0);
  });
});

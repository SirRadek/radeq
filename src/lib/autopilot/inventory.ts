import type { AutopilotAgentRole } from '../../data/autopilot/agents';
import type { AutopilotProject, AutopilotPriority, AutopilotProjectSource } from '../../data/autopilot/projects';
import type { AutopilotSkill, AutopilotSkillCategory } from '../../data/autopilot/skills';
import type { VerificationGate } from '../../data/autopilot/verification';

export function groupProjectsBySource(projects: AutopilotProject[]) {
  return groupBy(projects, ['local', 'github', 'deployment'] as const, (project) => project.source);
}

export function groupProjectsByPriority(projects: AutopilotProject[]) {
  return groupBy(projects, ['P0', 'P1', 'P2', 'P3', 'P4'] as const, (project) => project.priority);
}

export function groupSkillsByCategory(skills: AutopilotSkill[]) {
  return groupBy(
    skills,
    ['process', 'platform', 'security', 'docs', 'model-provider', 'compression'] as const,
    (skill) => skill.category,
  );
}

export function summarizeInventory({
  projects,
  skills,
  agents,
  gates,
}: {
  projects: AutopilotProject[];
  skills: AutopilotSkill[];
  agents: AutopilotAgentRole[];
  gates: VerificationGate[];
}) {
  return {
    projectCount: projects.length,
    skillCount: skills.length,
    agentCount: agents.length,
    requiredGateCount: gates.filter((gate) => gate.status === 'required').length,
    activeProjectCount: projects.filter((project) => project.status === 'active').length,
  };
}

function groupBy<TItem, TKey extends string>(
  items: TItem[],
  keys: readonly TKey[],
  getKey: (item: TItem) => TKey,
): Record<TKey, TItem[]> {
  const grouped = {} as Record<TKey, TItem[]>;

  for (const key of keys) {
    grouped[key] = [];
  }

  for (const item of items) {
    grouped[getKey(item)].push(item);
  }

  return grouped;
}

export type { AutopilotPriority, AutopilotProjectSource, AutopilotSkillCategory };

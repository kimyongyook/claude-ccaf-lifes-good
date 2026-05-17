import type { PlaybookDomain } from "@/types";

// Playbook's 4 architectural domains (different framing from exam's 5 domains).
// Used for cross-cutting pattern mapping.

export const PLAYBOOK_DOMAINS: PlaybookDomain[] = [
  {
    id: "data-extraction",
    title: "Structured Data Extraction",
    traits: "High Volume, Strict Schemas, Batch Pipelines",
    examScenarios: ["structured-data-extraction", "long-document-processing"],
  },
  {
    id: "customer-support",
    title: "Customer Support Orchestration",
    traits: "Stateful, Human-in-the-Loop, Policy Constraints",
    examScenarios: [
      "customer-support-resolution",
      "conversational-ai-patterns",
      "claude-for-operations",
    ],
  },
  {
    id: "developer-productivity",
    title: "Developer Productivity",
    traits: "Dynamic Tasks, Iterative Context, Advanced Tool Use",
    examScenarios: [
      "code-gen-claude-code",
      "developer-productivity",
      "claude-code-ci",
      "developer-tooling-agent",
      "code-execution-agent",
    ],
  },
  {
    id: "multi-agent",
    title: "Multi-Agent Systems",
    traits: "Parallel Processing, Shared Memory, Cross-Agent Synthesis",
    examScenarios: [
      "multi-agent-research",
      "agent-tool-design",
      "enterprise-knowledge-mgmt",
    ],
  },
];

export const PLAYBOOK_DOMAIN_BY_ID = Object.fromEntries(
  PLAYBOOK_DOMAINS.map((d) => [d.id, d]),
) as Record<import("@/types").PlaybookDomainId, PlaybookDomain>;

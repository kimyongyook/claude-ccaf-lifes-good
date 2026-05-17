import type { Domain } from "@/types";

export const DOMAINS: Domain[] = [
  {
    id: "agentic-architecture",
    number: 1,
    title: "Agentic Architecture & Orchestration",
    shortTitle: "Agentic Architecture",
    weight: 0.27,
    description:
      "Design and implement agentic loops, multi-agent orchestration, subagent invocation, multi-step workflow enforcement, Agent SDK hooks, task decomposition, and session state management.",
    taskStatementRefs: ["1.1", "1.2", "1.3", "1.4", "1.5", "1.6", "1.7"],
  },
  {
    id: "tool-design-mcp",
    number: 2,
    title: "Tool Design & MCP Integration",
    shortTitle: "Tool & MCP",
    weight: 0.18,
    description:
      "Design effective tool interfaces, structured error responses, tool distribution and tool_choice, MCP server integration, and built-in tool selection.",
    taskStatementRefs: ["2.1", "2.2", "2.3", "2.4", "2.5"],
  },
  {
    id: "claude-code-workflows",
    number: 3,
    title: "Claude Code Configuration & Workflows",
    shortTitle: "Claude Code",
    weight: 0.2,
    description:
      "Configure CLAUDE.md hierarchy, custom slash commands and skills, path-specific rules, plan mode vs direct execution, iterative refinement, and CI/CD integration.",
    taskStatementRefs: ["3.1", "3.2", "3.3", "3.4", "3.5", "3.6"],
  },
  {
    id: "prompt-engineering",
    number: 4,
    title: "Prompt Engineering & Structured Output",
    shortTitle: "Prompt & Output",
    weight: 0.2,
    description:
      "Design prompts with explicit criteria, apply few-shot prompting, enforce structured output with tool use and JSON schemas, implement validation-retry loops, batch processing, and multi-pass review architectures.",
    taskStatementRefs: ["4.1", "4.2", "4.3", "4.4", "4.5", "4.6"],
  },
  {
    id: "context-reliability",
    number: 5,
    title: "Context Management & Reliability",
    shortTitle: "Context & Reliability",
    weight: 0.15,
    description:
      "Manage conversation context across long interactions, design escalation and ambiguity resolution patterns, implement error propagation, manage large codebase context, design human review workflows, and preserve information provenance.",
    taskStatementRefs: ["5.1", "5.2", "5.3", "5.4", "5.5", "5.6"],
  },
];

export const DOMAIN_BY_ID = Object.fromEntries(
  DOMAINS.map((d) => [d.id, d]),
) as Record<import("@/types").DomainId, Domain>;

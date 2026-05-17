import type { Scenario } from "@/types";

export const SCENARIOS: Scenario[] = [
  // ── Official 6 (from exam guide) ──────────────────────────────
  {
    id: "customer-support-resolution",
    title: "Customer Support Resolution Agent",
    description:
      "Build a customer support resolution agent using Claude Agent SDK. Handles high-ambiguity requests like returns, billing disputes, and account issues, with custom MCP tools (get_customer, lookup_order, process_refund, escalate_to_human). Target 80%+ first-contact resolution while knowing when to escalate.",
    primaryDomains: [
      "agentic-architecture",
      "tool-design-mcp",
      "context-reliability",
    ],
    playbookDomain: "customer-support",
    isOfficial: true,
  },
  {
    id: "code-gen-claude-code",
    title: "Code Generation with Claude Code",
    description:
      "Use Claude Code to accelerate software development — code generation, refactoring, debugging, and documentation. Integrate into development workflow with custom slash commands, CLAUDE.md configurations, and plan mode vs direct execution decisions.",
    primaryDomains: ["claude-code-workflows", "context-reliability"],
    playbookDomain: "developer-productivity",
    isOfficial: true,
  },
  {
    id: "multi-agent-research",
    title: "Multi-Agent Research System",
    description:
      "Build a multi-agent research system using Claude Agent SDK. A coordinator agent delegates to specialized subagents: web search, document analysis, synthesis, and report generation. The system produces comprehensive, cited reports.",
    primaryDomains: [
      "agentic-architecture",
      "tool-design-mcp",
      "context-reliability",
    ],
    playbookDomain: "multi-agent",
    isOfficial: true,
  },
  {
    id: "developer-productivity",
    title: "Developer Productivity with Claude",
    description:
      "Build developer productivity tools using Claude Agent SDK. The agent explores unfamiliar codebases, understands legacy systems, generates boilerplate, and automates repetitive tasks. Uses built-in tools (Read, Write, Bash, Grep, Glob) and integrates with MCP servers.",
    primaryDomains: [
      "tool-design-mcp",
      "claude-code-workflows",
      "agentic-architecture",
    ],
    playbookDomain: "developer-productivity",
    isOfficial: true,
  },
  {
    id: "claude-code-ci",
    title: "Claude Code for Continuous Integration",
    description:
      "Integrate Claude Code into the CI/CD pipeline. The system runs automated code reviews, generates test cases, and provides actionable feedback on pull requests while minimizing false positives.",
    primaryDomains: ["claude-code-workflows", "prompt-engineering"],
    playbookDomain: "developer-productivity",
    isOfficial: true,
  },
  {
    id: "structured-data-extraction",
    title: "Structured Data Extraction",
    description:
      "Build a structured data extraction system using Claude. Extracts information from unstructured documents, validates against JSON schemas, maintains high accuracy, gracefully handles edge cases, and integrates with downstream systems.",
    primaryDomains: ["prompt-engineering", "context-reliability"],
    playbookDomain: "data-extraction",
    isOfficial: true,
  },

  // ── Additional 7 (from Reddit field reports) ──────────────────
  {
    id: "agent-tool-design",
    title: "Agent Tool Design",
    description:
      "Design custom MCP tools and agent interfaces for a specialized domain. Optimize tool descriptions, distribute tools across agents, and configure tool_choice for reliability.",
    primaryDomains: ["tool-design-mcp", "agentic-architecture"],
    playbookDomain: "multi-agent",
    isOfficial: false,
  },
  {
    id: "long-document-processing",
    title: "Long Document Processing",
    description:
      "Process very long documents (contracts, technical specs, research papers) with extraction and analysis pipelines. Manage context budgets and handle the 'lost in the middle' effect.",
    primaryDomains: ["context-reliability", "prompt-engineering"],
    playbookDomain: "data-extraction",
    isOfficial: false,
  },
  {
    id: "claude-for-operations",
    title: "Claude for Operations",
    description:
      "Use Claude in operational workflows — incident response, runbook execution, monitoring summarization, on-call triage. Requires compliance, audit logging, and clear escalation paths.",
    primaryDomains: ["context-reliability", "agentic-architecture"],
    playbookDomain: "customer-support",
    isOfficial: false,
  },
  {
    id: "conversational-ai-patterns",
    title: "Conversational AI Patterns",
    description:
      "Design conversational AI experiences with context preservation, ambiguity handling, multi-turn coherence, and graceful failure modes.",
    primaryDomains: ["context-reliability", "prompt-engineering"],
    playbookDomain: "customer-support",
    isOfficial: false,
  },
  {
    id: "enterprise-knowledge-mgmt",
    title: "Enterprise Knowledge Management Agent",
    description:
      "Build an agent that searches across enterprise knowledge bases, synthesizes findings with citations, and handles source provenance across multiple data domains.",
    primaryDomains: [
      "agentic-architecture",
      "context-reliability",
      "tool-design-mcp",
    ],
    playbookDomain: "multi-agent",
    isOfficial: false,
  },
  {
    id: "developer-tooling-agent",
    title: "Developer Tooling Agent",
    description:
      "Build a developer-facing tooling agent — code search, refactoring, dependency analysis, migration assistance. Integrates granular MCP tools alongside built-in primitives.",
    primaryDomains: ["tool-design-mcp", "claude-code-workflows"],
    playbookDomain: "developer-productivity",
    isOfficial: false,
  },
  {
    id: "code-execution-agent",
    title: "Code Execution Agent",
    description:
      "Build an agent that generates and executes code with proper sandboxing, error handling, iterative refinement based on test failures, and validation of execution results.",
    primaryDomains: ["prompt-engineering", "claude-code-workflows"],
    playbookDomain: "developer-productivity",
    isOfficial: false,
  },
];

export const SCENARIO_BY_ID = Object.fromEntries(
  SCENARIOS.map((s) => [s.id, s]),
) as Record<import("@/types").ScenarioId, Scenario>;

export const OFFICIAL_SCENARIOS = SCENARIOS.filter((s) => s.isOfficial);
export const ADDITIONAL_SCENARIOS = SCENARIOS.filter((s) => !s.isOfficial);

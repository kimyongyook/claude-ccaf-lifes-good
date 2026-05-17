import type { GoldenRule } from "@/types";

// The 5 golden rules from the Architect's Playbook.
// These are scenario-agnostic — applicable across all 13 scenarios.

export const GOLDEN_RULES: GoldenRule[] = [
  {
    id: "app-layer-intercept",
    number: 1,
    title: "Compliance via Application-Layer Intercept (NOT prompts)",
    antiPattern:
      'Relying on emphatic system prompts ("CRITICAL POLICY: NEVER process >$500") — still yields ~3% failure rate.',
    pattern:
      "Implement an application-layer hook that intercepts tool calls. When the process amount exceeds a threshold, block it server-side and invoke escalation. Model discretion is removed.",
    description:
      "When business rules require guaranteed compliance (PII, financial limits, identity verification), the only safe pattern is programmatic enforcement at the application layer. Prompts have a non-zero failure rate.",
  },
  {
    id: "batch-routing",
    number: 2,
    title: "Async/Batch via Message Batches API (NOT real-time default)",
    antiPattern:
      "Defaulting to the real-time Messages API for all workloads, including overnight reports and nightly audits.",
    pattern:
      "Route based on SLA. <30 min urgent → real-time. Standard/overnight workflows → Message Batches API (50% savings, 24h window, custom_id for correlation).",
    description:
      "Never default to real-time for asynchronous needs. Match the API to the workload's latency tolerance.",
  },
  {
    id: "tool-choice-enforcement",
    number: 3,
    title: "Tool Ordering via tool_choice (NOT prompt begging)",
    antiPattern:
      'Adding emphatic prompt instructions like "ALWAYS call extract_metadata first" — non-deterministic.',
    pattern:
      'Use the API\'s tool_choice constraint. Set tool_choice: {"type": "tool", "name": "extract_metadata"} for the first API call to guarantee execution order.',
    description:
      "When a specific tool must be called first (e.g., metadata extraction before enrichment), use the API constraint, not prompt language.",
  },
  {
    id: "long-session-compression",
    number: 4,
    title: "Long Session: Narrative Summary + Verbatim Active Issue",
    antiPattern:
      "Passing full verbatim conversation history across 48+ turns covering multiple resolved topics.",
    pattern:
      "Summarize earlier resolved turns into a narrative description. Preserve the full verbatim message history only for the active, unresolved issue.",
    description:
      "Context windows have limits. Compress what's done, keep what's active.",
  },
  {
    id: "goal-oriented-delegation",
    number: 5,
    title: "Subagent Delegation: Goals + Criteria (NOT procedural steps)",
    antiPattern:
      'Giving a web search subagent step-by-step instructions ("Step 1: Search X. Step 2: Read Y. Step 3: Extract Z.") — fails rigidly on emerging topics.',
    pattern:
      "Specify research goals and quality criteria. Let the specialized subagent determine its own search strategy. Keep tool interfaces generic but add enum parameters (e.g., analysis_type: extraction | summarization) to guide behavior.",
    description:
      "Subagents are specialists — let them adapt. Procedural micromanagement defeats the purpose.",
  },
];

export const GOLDEN_RULE_BY_ID = Object.fromEntries(
  GOLDEN_RULES.map((r) => [r.id, r]),
) as Record<import("@/types").GoldenRuleId, GoldenRule>;

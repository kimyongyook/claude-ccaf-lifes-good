import type { Challenge } from "@/types";

// The Architect's Hierarchy of Constraints (Playbook).
// Each architectural decision sits in this trade-off space.

export const CHALLENGES: Challenge[] = [
  {
    id: "token-bloat",
    title: "Token Bloat",
    description:
      "Context windows fill with verbose tool outputs, accumulated history, and redundant data — degrading performance and increasing cost.",
    mitigation:
      "Application-side filtering, scratchpad files, shared vector stores, narrative summarization of resolved turns.",
  },
  {
    id: "latency",
    title: "Latency",
    description:
      "Sequential processing and lack of caching cause user-facing delays in agent workflows.",
    mitigation: "Parallelization (parallel subagents) + prompt caching.",
  },
  {
    id: "compliance",
    title: "Compliance / Control",
    description:
      "Business rules and policy constraints that require zero-tolerance enforcement — emphatic prompts still yield ~3% failure rates.",
    mitigation:
      "Application-layer intercepts (server-side hooks) + tool_choice enforcement. NEVER rely on prompts.",
  },
  {
    id: "accuracy",
    title: "Accuracy",
    description:
      "Semantic errors that strict schemas don't catch (line items not summing to total, plausible hallucinations, attribution loss in synthesis).",
    mitigation:
      "Structured intermediate representations, schema redundancy (calculated vs stated), few-shot examples, granular MCP tools.",
  },
  {
    id: "cost",
    title: "Cost",
    description:
      "Real-time API calls for non-urgent workloads waste compute. Daisy-chained conversation logs scale token costs exponentially.",
    mitigation:
      "Batch APIs (50% savings, 24h window), context pruning, shared vector stores.",
  },
];

export const CHALLENGE_BY_ID = Object.fromEntries(
  CHALLENGES.map((c) => [c.id, c]),
) as Record<import("@/types").ChallengeId, Challenge>;

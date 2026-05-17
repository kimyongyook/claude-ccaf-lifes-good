import type { TaskStatement } from "@/types";

// Task statements from the official Exam Guide.
// Knowledge and skills compressed to keywords for searchability.

export const TASK_STATEMENTS: TaskStatement[] = [
  // Domain 1: Agentic Architecture & Orchestration
  {
    ref: "1.1",
    domain: "agentic-architecture",
    title: "Design and implement agentic loops for autonomous task execution",
    knowledge: [
      "Agentic loop lifecycle (request → stop_reason → tool execution → next iteration)",
      'stop_reason values: "tool_use" vs "end_turn"',
      "Tool result appending to conversation history",
      "Model-driven vs pre-configured decision-making",
    ],
    skills: [
      "Control flow on stop_reason",
      "Avoid parsing natural language as loop signals",
      "Avoid arbitrary iteration caps as primary stop mechanism",
    ],
  },
  {
    ref: "1.2",
    domain: "agentic-architecture",
    title: "Orchestrate multi-agent systems with coordinator-subagent patterns",
    knowledge: [
      "Hub-and-spoke architecture",
      "Subagent context isolation",
      "Coordinator role: task decomposition, delegation, aggregation",
      "Risks of narrow decomposition",
    ],
    skills: [
      "Dynamic subagent selection by query complexity",
      "Scope partitioning",
      "Iterative refinement loops",
      "Routing all subagent communication through coordinator",
    ],
  },
  {
    ref: "1.3",
    domain: "agentic-architecture",
    title: "Configure subagent invocation, context passing, and spawning",
    knowledge: [
      "Task tool for subagent spawning",
      'allowedTools must include "Task"',
      "Explicit context passing (no auto-inheritance)",
      "AgentDefinition config",
      "fork_session for divergent exploration",
    ],
    skills: [
      "Include complete prior findings in subagent prompts",
      "Structured data with metadata for attribution",
      "Parallel Task tool calls in single response",
      "Goal-oriented prompts (not procedural)",
    ],
  },
  {
    ref: "1.4",
    domain: "agentic-architecture",
    title: "Implement multi-step workflows with enforcement and handoff patterns",
    knowledge: [
      "Programmatic enforcement (hooks, prerequisite gates) vs prompt guidance",
      "Deterministic compliance requirements",
      "Structured handoff protocols",
    ],
    skills: [
      "Programmatic prerequisites blocking downstream tool calls",
      "Multi-concern request decomposition",
      "Structured escalation summaries (customer_id, root_cause, amount, recommended_action)",
    ],
  },
  {
    ref: "1.5",
    domain: "agentic-architecture",
    title: "Apply Agent SDK hooks for tool call interception and data normalization",
    knowledge: [
      "PostToolUse hooks",
      "Pre-tool-call interception",
      "Hooks for deterministic guarantees",
    ],
    skills: [
      "PostToolUse hooks for format normalization",
      "Block policy-violating actions and redirect",
      "Choose hooks over prompts for guaranteed compliance",
    ],
  },
  {
    ref: "1.6",
    domain: "agentic-architecture",
    title: "Design task decomposition strategies for complex workflows",
    knowledge: [
      "Fixed prompt chaining vs dynamic adaptive decomposition",
      "When predictable multi-aspect vs open-ended",
    ],
    skills: [
      "Match decomposition to workflow type",
      "Per-file analysis + cross-file integration pass",
      "Map structure first for open-ended tasks",
    ],
  },
  {
    ref: "1.7",
    domain: "agentic-architecture",
    title: "Manage session state, resumption, and forking",
    knowledge: [
      "--resume <session-name>",
      "fork_session for independent branches",
      "Stale tool result risks on resume",
    ],
    skills: [
      "Inform agent of changed files on resume",
      "Resume vs start fresh with injected summary",
      "fork_session for A/B exploration",
    ],
  },

  // Domain 2: Tool Design & MCP Integration
  {
    ref: "2.1",
    domain: "tool-design-mcp",
    title: "Design effective tool interfaces with clear descriptions and boundaries",
    knowledge: [
      "Tool descriptions = primary mechanism for tool selection",
      "Importance of input formats, examples, edge cases",
      "Ambiguous/overlapping descriptions cause misrouting",
    ],
    skills: [
      "Differentiate similar tools in descriptions",
      "Rename tools to eliminate overlap",
      "Split generic into purpose-specific tools",
    ],
  },
  {
    ref: "2.2",
    domain: "tool-design-mcp",
    title: "Implement structured error responses for MCP tools",
    knowledge: [
      "MCP isError flag",
      "Error categories: transient, validation, business, permission",
      "isRetryable boolean",
    ],
    skills: [
      "Return structured error metadata (errorCategory, isRetryable, description)",
      "Local recovery before propagating",
      "Distinguish access failures from valid empty results",
    ],
  },
  {
    ref: "2.3",
    domain: "tool-design-mcp",
    title: "Distribute tools appropriately across agents and configure tool choice",
    knowledge: [
      "Too many tools (18+) degrades selection",
      "tool_choice options: auto, any, forced",
      "Scoped cross-role tools for high-frequency needs",
    ],
    skills: [
      "Restrict subagent tool sets to role",
      'tool_choice: "any" to guarantee tool call',
      "Forced tool selection for ordering",
    ],
  },
  {
    ref: "2.4",
    domain: "tool-design-mcp",
    title: "Integrate MCP servers into Claude Code and agent workflows",
    knowledge: [
      "Project-level .mcp.json (shared) vs user-level ~/.claude.json (personal)",
      "Environment variable expansion",
      "MCP resources for content catalogs",
    ],
    skills: [
      "Shared MCP server config with env var expansion",
      "Community vs custom MCP servers",
      "Expose content catalogs as MCP resources",
    ],
  },
  {
    ref: "2.5",
    domain: "tool-design-mcp",
    title: "Select and apply built-in tools (Read, Write, Edit, Bash, Grep, Glob)",
    knowledge: [
      "Grep for content search",
      "Glob for file path patterns",
      "Read+Write fallback when Edit can't find unique anchor",
    ],
    skills: [
      "Grep for function/error/import search",
      "Glob for naming patterns (e.g., **/*.test.tsx)",
      "Incremental codebase understanding (Grep → Read → trace flows)",
    ],
  },

  // Domain 3: Claude Code Configuration & Workflows
  {
    ref: "3.1",
    domain: "claude-code-workflows",
    title:
      "Configure CLAUDE.md files with appropriate hierarchy, scoping, and modular organization",
    knowledge: [
      "User / project / directory hierarchy",
      "@import for modular composition",
      ".claude/rules/ as alternative to monolithic CLAUDE.md",
    ],
    skills: [
      "Diagnose hierarchy issues",
      "Selective @import based on package context",
      "Split large CLAUDE.md into focused topic files",
    ],
  },
  {
    ref: "3.2",
    domain: "claude-code-workflows",
    title: "Create and configure custom slash commands and skills",
    knowledge: [
      "Project-scoped .claude/commands/ vs user-scoped ~/.claude/commands/",
      "Skill frontmatter: context: fork, allowed-tools, argument-hint",
    ],
    skills: [
      "Project-scoped commands for team availability",
      "context: fork to isolate verbose-output skills",
      "argument-hint to prompt for required parameters",
    ],
  },
  {
    ref: "3.3",
    domain: "claude-code-workflows",
    title: "Apply path-specific rules for conditional convention loading",
    knowledge: [
      ".claude/rules/ with YAML paths globs",
      "Rules load only on matching files",
      "Advantage over directory-bound CLAUDE.md",
    ],
    skills: [
      'paths: ["terraform/**/*"] style rule scoping',
      "Glob patterns for cross-directory file types",
      "Path rules vs subdirectory CLAUDE.md trade-offs",
    ],
  },
  {
    ref: "3.4",
    domain: "claude-code-workflows",
    title: "Determine when to use plan mode vs direct execution",
    knowledge: [
      "Plan mode for complex, multi-file, architectural tasks",
      "Direct execution for well-scoped changes",
      "Explore subagent for verbose discovery",
    ],
    skills: [
      "Plan mode for restructuring, migrations, multiple valid approaches",
      "Direct execution for clear-scope bug fixes",
      "Combine plan + direct execution sequentially",
    ],
  },
  {
    ref: "3.5",
    domain: "claude-code-workflows",
    title: "Apply iterative refinement techniques for progressive improvement",
    knowledge: [
      "Concrete input/output examples",
      "Test-driven iteration",
      "Interview pattern",
      "Single message for interacting problems vs sequential for independent",
    ],
    skills: [
      "Provide 2-3 concrete examples for transformations",
      "Write test suites first, iterate on failures",
      "Use interview pattern in unfamiliar domains",
    ],
  },
  {
    ref: "3.6",
    domain: "claude-code-workflows",
    title: "Integrate Claude Code into CI/CD pipelines",
    knowledge: [
      "-p / --print flag for non-interactive mode",
      "--output-format json + --json-schema",
      "CLAUDE.md provides project context to CI",
      "Session context isolation between generator and reviewer",
    ],
    skills: [
      "-p flag prevents interactive hangs",
      "JSON output for inline PR comments",
      "Include prior review findings for incremental review",
      "Provide test files to avoid duplicate scenarios",
    ],
  },

  // Domain 4: Prompt Engineering & Structured Output
  {
    ref: "4.1",
    domain: "prompt-engineering",
    title: "Design prompts with explicit criteria to improve precision",
    knowledge: [
      'Explicit categorical criteria over vague ("be conservative")',
      "False positive impact on developer trust",
    ],
    skills: [
      "Specific review criteria (which issues to report vs skip)",
      "Temporarily disable high-false-positive categories",
      "Severity criteria with concrete code examples",
    ],
  },
  {
    ref: "4.2",
    domain: "prompt-engineering",
    title: "Apply few-shot prompting to improve output consistency and quality",
    knowledge: [
      "Few-shot for ambiguous-case handling",
      "Generalization to novel patterns",
      "Hallucination reduction in extraction",
    ],
    skills: [
      "2-4 targeted examples for ambiguous scenarios",
      "Examples demonstrating output format",
      "Examples for varied document structures",
    ],
  },
  {
    ref: "4.3",
    domain: "prompt-engineering",
    title: "Enforce structured output using tool use and JSON schemas",
    knowledge: [
      "tool_use with JSON schemas = guaranteed syntax compliance",
      "tool_choice: auto vs any vs forced",
      "Strict schemas eliminate syntax errors, not semantic",
    ],
    skills: [
      "JSON schema as tool input parameters",
      'tool_choice: "any" when type unknown',
      "Forced tool selection for ordering",
      "Optional/nullable fields to prevent fabrication",
    ],
  },
  {
    ref: "4.4",
    domain: "prompt-engineering",
    title: "Implement validation, retry, and feedback loops for extraction quality",
    knowledge: [
      "Retry-with-error-feedback for format errors",
      "Limits of retry: information genuinely absent",
      "detected_pattern field for systematic analysis",
    ],
    skills: [
      "Append validation errors to retry prompts",
      "Identify when to fail fast vs retry",
      'Self-correction via redundant fields (calculated_total vs stated_total, conflict_detected boolean)',
    ],
  },
  {
    ref: "4.5",
    domain: "prompt-engineering",
    title: "Design efficient batch processing strategies",
    knowledge: [
      "Message Batches API: 50% savings, 24h window, no SLA",
      "Latency-tolerant vs blocking workloads",
      "No multi-turn tool calling in batch",
      "custom_id for correlation",
    ],
    skills: [
      "Match API to latency requirement",
      "Batch submission frequency for SLA",
      "Resubmit failures by custom_id",
      "Sample-test before large batches",
    ],
  },
  {
    ref: "4.6",
    domain: "prompt-engineering",
    title: "Design multi-instance and multi-pass review architectures",
    knowledge: [
      "Self-review limitations (retains reasoning context)",
      "Independent review instance",
      "Per-file local + cross-file integration passes",
    ],
    skills: [
      "Independent Claude instance to review generated code",
      "Per-file passes for local issues",
      "Verification passes with self-reported confidence",
    ],
  },

  // Domain 5: Context Management & Reliability
  {
    ref: "5.1",
    domain: "context-reliability",
    title: "Manage conversation context to preserve critical information",
    knowledge: [
      "Progressive summarization risks",
      "Lost-in-the-middle effect",
      "Tool results consume disproportionate tokens",
    ],
    skills: [
      'Extract transactional facts into persistent "case facts" block',
      "Trim verbose tool outputs",
      "Position key findings at beginning",
      "Require structured outputs over verbose content",
    ],
  },
  {
    ref: "5.2",
    domain: "context-reliability",
    title: "Design effective escalation and ambiguity resolution patterns",
    knowledge: [
      "Appropriate escalation triggers (request, policy gap, inability to progress)",
      "Immediate escalation vs investigation first",
      "Sentiment/self-confidence as unreliable proxies",
    ],
    skills: [
      "Explicit escalation criteria with few-shot examples",
      "Honor explicit human requests immediately",
      "Ask for additional identifiers on multiple matches",
    ],
  },
  {
    ref: "5.3",
    domain: "context-reliability",
    title: "Implement error propagation strategies across multi-agent systems",
    knowledge: [
      "Structured error context for coordinator recovery",
      "Access failures vs valid empty results",
      'Generic error statuses hide context',
    ],
    skills: [
      "Return failure type + attempted query + partial results + alternatives",
      "Local recovery for transient failures",
      "Structure synthesis with coverage annotations",
    ],
  },
  {
    ref: "5.4",
    domain: "context-reliability",
    title: "Manage context effectively in large codebase exploration",
    knowledge: [
      "Context degradation in extended sessions",
      "Scratchpad files for persisting findings",
      "Subagent delegation for verbose output",
      "Structured state for crash recovery",
    ],
    skills: [
      "Spawn subagents for specific investigation questions",
      "Maintain scratchpad files",
      "Inject summaries from prior phases",
      "/compact to reduce context usage",
    ],
  },
  {
    ref: "5.5",
    domain: "context-reliability",
    title: "Design human review workflows and confidence calibration",
    knowledge: [
      "Aggregate accuracy may mask per-type failures",
      "Stratified random sampling for error detection",
      "Field-level confidence calibrated via labeled sets",
    ],
    skills: [
      "Stratified sampling of high-confidence extractions",
      "Per-document-type accuracy validation",
      "Field-level confidence + calibrated thresholds",
      "Route low-confidence to human review",
    ],
  },
  {
    ref: "5.6",
    domain: "context-reliability",
    title: "Preserve information provenance and handle uncertainty",
    knowledge: [
      "Attribution loss during summarization",
      "Conflicting statistics from credible sources",
      "Temporal data: publication/collection dates",
    ],
    skills: [
      "Require subagents to output structured claim-source mappings",
      "Sections distinguishing well-established from contested findings",
      "Annotate conflicts rather than arbitrarily select",
      "Render content types appropriately (tables, prose, structured lists)",
    ],
  },
];

export const TASK_BY_REF = Object.fromEntries(
  TASK_STATEMENTS.map((t) => [t.ref, t]),
) as Record<string, TaskStatement>;

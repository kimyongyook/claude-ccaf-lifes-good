import type { Pattern } from "@/types";

// All architectural patterns extracted from the Exam Guide task statements
// and the Architect's Playbook. Each pattern is tagged with its domain,
// playbook domain (where applicable), constraint it addresses, and golden rule.

export const PATTERNS: Pattern[] = [
  // ── Domain 1: Agentic Architecture & Orchestration ─────────────
  {
    id: "agentic-loop-stop-reason",
    title: "Agentic Loop via stop_reason",
    domain: "agentic-architecture",
    antiPattern:
      "Parsing natural language signals to determine loop termination, setting arbitrary iteration caps, or checking assistant text content as a completion indicator.",
    pattern:
      'Inspect stop_reason: continue the loop while "tool_use", terminate on "end_turn". Append tool results to conversation history between iterations.',
    whenToUse: "Any custom agentic loop with tool calls.",
    sourceRef: "Exam Guide Task 1.1",
  },
  {
    id: "coordinator-subagent-hub-spoke",
    title: "Hub-and-Spoke Coordinator",
    domain: "agentic-architecture",
    playbookDomain: "multi-agent",
    antiPattern:
      "Subagents communicating directly with each other or inheriting parent context implicitly.",
    pattern:
      "Route all inter-subagent communication through the coordinator. Coordinator handles task decomposition, delegation, result aggregation, error handling, and decides which subagents to invoke based on query complexity.",
    whenToUse: "Multi-agent research, knowledge management, parallel synthesis workflows.",
    sourceRef: "Exam Guide Task 1.2",
  },
  {
    id: "explicit-context-passing",
    title: "Explicit Context Passing to Subagents",
    domain: "agentic-architecture",
    playbookDomain: "multi-agent",
    antiPattern:
      "Assuming subagents automatically inherit parent context or share memory between invocations.",
    pattern:
      "Subagents operate with isolated context. Include complete findings from prior agents directly in the subagent's prompt. Use structured data formats to separate content from metadata (source URLs, document names, page numbers) for attribution.",
    whenToUse: "Whenever a subagent needs prior findings to do its job.",
    sourceRef: "Exam Guide Task 1.3",
  },
  {
    id: "parallel-subagent-spawning",
    title: "Parallel Subagent Spawning",
    domain: "agentic-architecture",
    playbookDomain: "multi-agent",
    challenge: "latency",
    antiPattern:
      "Spawning subagents across separate sequential turns when their tasks are independent.",
    pattern:
      "Emit multiple Task tool calls in a single coordinator response to launch subagents in parallel. Each handles a subset of work; the coordinator aggregates.",
    whenToUse: "12+ independent items (legal precedents, document corpus, parallel investigations).",
    sourceRef: "Playbook: Parallelization & Caching",
  },
  {
    id: "programmatic-prerequisite-gate",
    title: "Programmatic Prerequisite Gate",
    domain: "agentic-architecture",
    playbookDomain: "customer-support",
    challenge: "compliance",
    goldenRule: "app-layer-intercept",
    antiPattern:
      "Relying on system prompt instructions (e.g., 'always verify customer first') — non-deterministic, occasional bypass.",
    pattern:
      "Implement a programmatic prerequisite that blocks downstream tool calls (e.g., process_refund) until prerequisite steps have completed (e.g., get_customer returned a verified customer ID).",
    whenToUse: "Identity verification before financial operations, KYC before account changes.",
    sourceRef: "Exam Guide Sample Q1 + Task 1.4",
  },
  {
    id: "post-tool-use-hook",
    title: "PostToolUse Hook for Data Normalization",
    domain: "agentic-architecture",
    antiPattern:
      "Forcing the model to handle heterogeneous data formats (Unix timestamps, ISO 8601, numeric status codes) from different MCP tools.",
    pattern:
      "Implement PostToolUse hooks to normalize tool result formats before the model processes them. The model sees a consistent schema regardless of upstream variance.",
    whenToUse: "Multiple MCP tools returning inconsistent data shapes.",
    sourceRef: "Exam Guide Task 1.5",
  },
  {
    id: "pre-tool-use-intercept-hook",
    title: "Pre-Tool-Use Intercept Hook for Compliance",
    domain: "agentic-architecture",
    playbookDomain: "customer-support",
    challenge: "compliance",
    goldenRule: "app-layer-intercept",
    antiPattern:
      "Telling the model 'never refund over $500' in the system prompt — 3% failure rate is unacceptable for compliance.",
    pattern:
      "Implement tool call interception hooks that block policy-violating actions (e.g., refunds exceeding $500) and redirect to alternative workflows (e.g., human escalation).",
    whenToUse: "Any business rule with zero-tolerance requirements (financial limits, PII restrictions).",
    sourceRef: "Playbook: Zero-Tolerance Compliance",
  },
  {
    id: "prompt-chaining-vs-adaptive",
    title: "Prompt Chaining vs Adaptive Decomposition",
    domain: "agentic-architecture",
    antiPattern:
      "Using fixed sequential pipelines for open-ended investigation, or using adaptive decomposition for predictable multi-aspect reviews.",
    pattern:
      "Use prompt chaining (fixed pipeline) for predictable multi-aspect reviews. Use adaptive decomposition for open-ended tasks ('add comprehensive tests to a legacy codebase') by first mapping structure, then creating a prioritized plan.",
    whenToUse: "Choosing workflow architecture for a new task.",
    sourceRef: "Exam Guide Task 1.6",
  },
  {
    id: "named-session-resume",
    title: "Named Session Resume",
    domain: "agentic-architecture",
    playbookDomain: "developer-productivity",
    antiPattern:
      "Starting fresh sessions for ongoing investigations, losing all prior context.",
    pattern:
      "Use --resume <session-name> to continue named investigation sessions. When prior tool results may be stale, start a new session with an injected structured summary instead.",
    whenToUse: "Multi-day exploration tasks where context is mostly still valid.",
    sourceRef: "Exam Guide Task 1.7",
  },
  {
    id: "fork-session-ab",
    title: "fork_session for A/B Exploration",
    domain: "agentic-architecture",
    playbookDomain: "developer-productivity",
    antiPattern:
      "Exploring two distinct refactoring approaches or testing strategies in a single thread — confuses the agent and mixes context.",
    pattern:
      "Use fork_session to create independent branches from a shared analysis baseline. Allows deep exploration of A/B scenarios without context contamination.",
    whenToUse: "Comparing two implementation strategies, A/B refactor explorations.",
    sourceRef: "Playbook: Branching Reality",
  },
  {
    id: "structured-summary-handoff",
    title: "Structured Summary Handoff",
    domain: "agentic-architecture",
    playbookDomain: "customer-support",
    antiPattern:
      "Dumping raw conversation transcripts to human escalation agents who lack context.",
    pattern:
      "Pass a structured summary on handoff: { customer_id, root_cause, amount, recommended_action }. Don't make humans parse transcripts.",
    whenToUse: "Mid-process escalation to human agents.",
    sourceRef: "Playbook: The Escalation Handoff",
  },

  // ── Domain 2: Tool Design & MCP Integration ─────────────────────
  {
    id: "tool-description-quality",
    title: "Detailed Tool Descriptions",
    domain: "tool-design-mcp",
    antiPattern:
      "Minimal tool descriptions ('Retrieves customer information' / 'Retrieves order details') leading to misrouting between similar tools.",
    pattern:
      "Write descriptions that include input formats, example queries, edge cases, boundaries, and explicit comparison to similar tools. Tool descriptions are the primary mechanism for tool selection.",
    whenToUse: "Any tool that could be confused with another similar tool.",
    sourceRef: "Exam Guide Sample Q2 + Task 2.1",
  },
  {
    id: "tool-splitting-vs-consolidation",
    title: "Split Generic Tools into Purpose-Specific",
    domain: "tool-design-mcp",
    antiPattern:
      "Single generic tool (analyze_document) that does extraction, summarization, and verification.",
    pattern:
      "Split into purpose-specific tools with defined input/output contracts: extract_data_points, summarize_content, verify_claim_against_source.",
    whenToUse: "Generic tools causing the model to select wrong tool or use it incorrectly.",
    sourceRef: "Exam Guide Task 2.1",
  },
  {
    id: "structured-error-iserror",
    title: "Structured MCP Error with isError",
    domain: "tool-design-mcp",
    antiPattern:
      "Throwing application exceptions that crash the agent, returning empty strings, or generic 'Operation failed' messages.",
    pattern:
      "Return errors in the tool result content with isError: true. Include errorCategory (transient | validation | business | permission), isRetryable boolean, and human-readable description.",
    whenToUse: "Every MCP tool error handler.",
    sourceRef: "Exam Guide Task 2.2 + Playbook: Graceful Tool Failure",
  },
  {
    id: "tool-choice-forced",
    title: "tool_choice Forced Selection",
    domain: "tool-design-mcp",
    challenge: "compliance",
    goldenRule: "tool-choice-enforcement",
    antiPattern:
      "Relying on prompts to enforce 'always call extract_metadata first before enrichment tools'.",
    pattern:
      'Set tool_choice: {"type": "tool", "name": "extract_metadata"} for the first API call. Subsequent enrichment runs in follow-up turns.',
    whenToUse: "When a specific tool MUST be called first in a pipeline.",
    sourceRef: "Playbook: Forcing Execution Order",
  },
  {
    id: "tool-choice-any",
    title: 'tool_choice: "any" to Guarantee Structured Output',
    domain: "tool-design-mcp",
    antiPattern:
      "Using tool_choice: 'auto' when you need guaranteed structured output and the model may return text instead.",
    pattern:
      'Set tool_choice: "any" to guarantee the model calls a tool rather than returning conversational text. Useful when multiple extraction schemas exist and the document type is unknown.',
    whenToUse: "Extraction pipelines with multiple possible schemas.",
    sourceRef: "Exam Guide Task 2.3 / 4.3",
  },
  {
    id: "scoped-tool-access",
    title: "Scoped Tool Access (Principle of Least Privilege)",
    domain: "tool-design-mcp",
    antiPattern:
      "Giving every agent access to every tool — 18 tools instead of 4-5 degrades selection reliability.",
    pattern:
      "Restrict each subagent's tool set to those relevant to its role. Provide scoped cross-role tools (e.g., a verify_fact tool for the synthesis agent) for high-frequency needs while routing complex cases through the coordinator.",
    whenToUse: "Specialized subagents in multi-agent systems.",
    sourceRef: "Exam Guide Sample Q9 + Task 2.3",
  },
  {
    id: "mcp-project-vs-user-scope",
    title: "MCP Project vs User Scope",
    domain: "tool-design-mcp",
    antiPattern:
      "Putting team-shared MCP servers in ~/.claude.json where teammates can't access them.",
    pattern:
      "Project-level .mcp.json (committed to version control) for shared team tooling. User-level ~/.claude.json for personal/experimental servers. Use environment variable expansion (${GITHUB_TOKEN}) for credentials.",
    whenToUse: "Configuring MCP servers for a team.",
    sourceRef: "Exam Guide Task 2.4",
  },
  {
    id: "granular-mcp-tools",
    title: "Granular MCP Tools (over Monolithic)",
    domain: "tool-design-mcp",
    playbookDomain: "developer-productivity",
    challenge: "accuracy",
    antiPattern:
      "Providing a broad custom tool (analyze_dependencies) alongside built-in Grep — the agent defaults to Grep.",
    pattern:
      "Split broad tools into highly granular, single-purpose tools: list_imports, resolve_transitive_deps, detect_circular_deps. Enhance descriptions to explain when to prefer them over text manipulation.",
    whenToUse: "Whenever the agent ignores your custom MCP tool in favor of built-ins.",
    sourceRef: "Playbook: MCP Tool Specificity",
  },

  // ── Domain 3: Claude Code Configuration & Workflows ─────────────
  {
    id: "claude-md-hierarchy",
    title: "CLAUDE.md Hierarchy: User / Project / Directory",
    domain: "claude-code-workflows",
    antiPattern:
      "Putting team-shared instructions in ~/.claude/CLAUDE.md — they won't reach teammates via version control.",
    pattern:
      "User-level (~/.claude/CLAUDE.md) for personal preferences. Project-level (.claude/CLAUDE.md or root) for team-shared standards committed to VCS. Directory-level for subdirectory-specific conventions. Use @import for modular composition.",
    whenToUse: "Configuring Claude Code for any project.",
    sourceRef: "Exam Guide Task 3.1",
  },
  {
    id: "claude-rules-glob-paths",
    title: ".claude/rules/ with Glob Patterns",
    domain: "claude-code-workflows",
    antiPattern:
      "Placing test-specific conventions in a single subdirectory CLAUDE.md when test files are spread throughout the codebase.",
    pattern:
      'Create .claude/rules/*.md files with YAML frontmatter `paths: ["**/*.test.tsx"]`. Rules load only when editing matching files, regardless of directory location.',
    whenToUse: "Conventions that span multiple directories (test files, migration scripts).",
    sourceRef: "Exam Guide Sample Q6 + Task 3.3",
  },
  {
    id: "project-scoped-slash-command",
    title: "Project-Scoped Slash Command",
    domain: "claude-code-workflows",
    antiPattern:
      "Putting team-shared slash commands in ~/.claude/commands/ where teammates can't get them via clone.",
    pattern:
      "Create slash commands in .claude/commands/ (project repository) for team-wide availability via version control.",
    whenToUse: "Any reusable command the whole team should have.",
    sourceRef: "Exam Guide Sample Q4 + Task 3.2",
  },
  {
    id: "skill-context-fork",
    title: "Skills with context: fork",
    domain: "claude-code-workflows",
    antiPattern:
      "Running verbose-output skills (codebase analysis, brainstorming) in the main session — pollutes context.",
    pattern:
      "Use context: fork in skill frontmatter to isolate skills that produce verbose output. Skill outputs don't pollute the main conversation context.",
    whenToUse: "Skills with exploratory or verbose outputs.",
    sourceRef: "Exam Guide Task 3.2",
  },
  {
    id: "plan-mode-vs-direct",
    title: "Plan Mode vs Direct Execution",
    domain: "claude-code-workflows",
    antiPattern:
      "Starting in direct execution for monolith-to-microservices restructuring — discovers dependency conflicts mid-implementation, costly rework.",
    pattern:
      "Plan mode for complex tasks with architectural implications, multiple valid approaches, or multi-file modifications. Direct execution for well-scoped changes with clear scope (single-file bug fix).",
    whenToUse: "Any non-trivial task — choose mode based on complexity.",
    sourceRef: "Exam Guide Sample Q5 + Task 3.4",
  },
  {
    id: "explore-subagent",
    title: "Explore Subagent for Verbose Discovery",
    domain: "claude-code-workflows",
    playbookDomain: "developer-productivity",
    challenge: "token-bloat",
    antiPattern:
      "Reading 15 files sequentially in the main agent — overloads the context window with unrelated data.",
    pattern:
      "Use the Explore subagent for verbose discovery phases. The main agent receives a summary, preserving its context budget. Start broad → pinpoint dynamically.",
    whenToUse: "Multi-phase tasks where early phases produce verbose output.",
    sourceRef: "Playbook: Directed Codebase Exploration",
  },
  {
    id: "iterative-refinement-examples",
    title: "Iterative Refinement with Concrete Examples",
    domain: "claude-code-workflows",
    antiPattern:
      "Vague prose descriptions for transformations interpreted inconsistently across runs.",
    pattern:
      "Provide 2-3 concrete input/output examples to clarify transformation requirements. Write test suites first; iterate by sharing test failures.",
    whenToUse: "Code generation with ambiguous requirements.",
    sourceRef: "Exam Guide Task 3.5",
  },
  {
    id: "ci-print-flag",
    title: "Claude Code in CI: -p / --print Flag",
    domain: "claude-code-workflows",
    antiPattern:
      "Running claude in CI without flags — hangs waiting for interactive input.",
    pattern:
      'Use -p (or --print): `claude -p "Analyze this PR"`. Combine with --output-format json --json-schema for machine-parseable structured findings.',
    whenToUse: "Any Claude Code invocation from a non-interactive pipeline.",
    sourceRef: "Exam Guide Sample Q10 + Task 3.6",
  },

  // ── Domain 4: Prompt Engineering & Structured Output ────────────
  {
    id: "explicit-criteria-over-vague",
    title: "Explicit Criteria over Vague Instructions",
    domain: "prompt-engineering",
    antiPattern:
      "General instructions like 'be conservative' or 'only report high-confidence findings' — don't improve precision.",
    pattern:
      'Write specific categorical criteria. Example: "flag comments only when claimed behavior contradicts actual code behavior" vs "check that comments are accurate". Define severity levels with concrete code examples.',
    whenToUse: "Reducing false positives in code review or extraction tasks.",
    sourceRef: "Exam Guide Task 4.1",
  },
  {
    id: "few-shot-ambiguous-cases",
    title: "Few-Shot Examples for Ambiguous Cases",
    domain: "prompt-engineering",
    antiPattern:
      "Detailed prose instructions for ambiguous-case handling — model still produces inconsistent output.",
    pattern:
      "Create 2-4 targeted few-shot examples showing the reasoning for why one action was chosen over plausible alternatives. Few-shot examples enable generalization to novel patterns.",
    whenToUse: "Tool selection ambiguity, branch-level test coverage gaps, varied document structures.",
    sourceRef: "Exam Guide Sample Q3 + Task 4.2",
  },
  {
    id: "tool-use-json-schema",
    title: "Structured Output via tool_use + JSON Schema",
    domain: "prompt-engineering",
    antiPattern:
      "Instructing the model to 'output JSON' in prose — yields syntax errors and inconsistent formatting.",
    pattern:
      "Define extraction tools with JSON schemas as input parameters. Extract structured data from the tool_use response. Eliminates JSON syntax errors (but not semantic errors).",
    whenToUse: "Any structured output requirement.",
    sourceRef: "Exam Guide Task 4.3",
  },
  {
    id: "resilient-catch-all-enum",
    title: 'Resilient Catch-All Enum (with "other" + detail)',
    domain: "prompt-engineering",
    playbookDomain: "data-extraction",
    challenge: "accuracy",
    antiPattern:
      'Continuously expanding enum as edge cases arise: ["house", "apartment", "condo", "townhouse"] keeps failing on "studio" and "converted warehouse".',
    pattern:
      'Add an "other" value to the enum, paired with a detail string field. Schema captures unexpected types instead of failing validation.',
    whenToUse: "Any enum field on documents with high variability.",
    sourceRef: "Playbook: Designing Resilient Schemas",
  },
  {
    id: "schema-redundancy-totals",
    title: "Schema Redundancy (calculated_total + stated_total)",
    domain: "prompt-engineering",
    playbookDomain: "data-extraction",
    challenge: "accuracy",
    antiPattern:
      "Trusting OCR'd totals when 18% of invoices have line items that don't sum due to OCR errors.",
    pattern:
      "Extract both calculated_total (derived by model summing items) and stated_total (extracted directly from page). Flag for human review only when they mismatch.",
    whenToUse: "Document extraction where mathematical consistency matters (invoices, contracts).",
    sourceRef: "Playbook: Enforcing Mathematical Consistency",
  },
  {
    id: "null-handling-instruction",
    title: "Explicit Null Handling Instruction",
    domain: "prompt-engineering",
    playbookDomain: "data-extraction",
    antiPattern:
      "Letting nullable fields default — model invents plausible data (e.g., attendee_count: 500) when not directly stated.",
    pattern:
      'Add explicit prompt: "If field is not directly mentioned, return null". Pair with few-shot examples showing both null and normalized format outputs.',
    whenToUse: "Extraction where some fields are routinely absent.",
    sourceRef: "Playbook: Normalization and Null Handling",
  },
  {
    id: "format-only-retry-fail-fast",
    title: "Format-Only Retry (Fail Fast on Missing Info)",
    domain: "prompt-engineering",
    playbookDomain: "data-extraction",
    antiPattern:
      "Retrying when the required information is simply absent from the source document — wastes API calls, never succeeds.",
    pattern:
      "Append specific validation errors to retry prompts for formatting/structural errors (most resolve in 2-3 attempts). Recognize when info is missing and fail fast — don't retry.",
    whenToUse: "Any extraction with validation-retry loops.",
    sourceRef: "Playbook: Limits of Automated Retry",
  },
  {
    id: "batch-api-routing",
    title: "Message Batches API Routing",
    domain: "prompt-engineering",
    challenge: "cost",
    goldenRule: "batch-routing",
    antiPattern:
      "Defaulting to real-time API for overnight technical debt reports and weekly audits.",
    pattern:
      "Real-time API for blocking pre-merge checks. Message Batches API (50% savings, 24h window) for overnight reports. Match SLA to API.",
    whenToUse: "Distinguishing blocking vs non-blocking workloads.",
    sourceRef: "Exam Guide Sample Q11 + Task 4.5 + Playbook: Routing for Cost and SLA",
  },
  {
    id: "multi-pass-review",
    title: "Multi-Pass Review (Per-File + Cross-File)",
    domain: "prompt-engineering",
    antiPattern:
      "Single-pass review of 14-file PR — attention dilution causes inconsistent depth, missed bugs, contradictory findings.",
    pattern:
      "Split into focused passes: analyze each file individually for local issues, then run a separate integration-focused pass examining cross-file data flow.",
    whenToUse: "Large multi-file PR reviews.",
    sourceRef: "Exam Guide Sample Q12 + Task 4.6",
  },

  // ── Domain 5: Context Management & Reliability ──────────────────
  {
    id: "tool-context-pruning",
    title: "Application-Side Tool Context Pruning",
    domain: "context-reliability",
    playbookDomain: "customer-support",
    challenge: "token-bloat",
    antiPattern:
      "Letting lookup_order return all 40+ fields when the agent needs only the return status.",
    pattern:
      "Extract only relevant fields (items, purchase_date, return_window, status) at the application layer before the response reaches the conversation.",
    whenToUse: "Repeated tool calls returning verbose responses in support sessions.",
    sourceRef: "Playbook: Tool Context Pruning",
  },
  {
    id: "scratchpad-md",
    title: "Scratchpad.md for Long Exploration",
    domain: "context-reliability",
    playbookDomain: "developer-productivity",
    challenge: "token-bloat",
    antiPattern:
      "Letting the agent give inconsistent answers about early discoveries after 30+ minutes of exploration.",
    pattern:
      "Have the agent actively maintain a scratchpad file recording key findings, architectural maps, and decisions. Reference this dense structured file for subsequent questions.",
    whenToUse: "Extended (30+ min) codebase exploration or investigation sessions.",
    sourceRef: "Playbook: The Scratchpad Pattern",
  },
  {
    id: "filter-stale-tool-results",
    title: "Programmatic Filter of Stale tool_results",
    domain: "context-reliability",
    playbookDomain: "customer-support",
    antiPattern:
      "Resuming a session 4 hours later and letting the model confidently quote outdated 'Expected resolution: 24h' from prior tool calls.",
    pattern:
      "Resume with full conversation history, but programmatically filter out previous tool_result messages. Keep only human/assistant turns so the agent must re-fetch needed data.",
    whenToUse: "Returning customer sessions, async workflow resumption.",
    sourceRef: "Playbook: Resuming Asynchronous Sessions",
  },
  {
    id: "narrative-summary-active-verbatim",
    title: "Narrative Summary + Verbatim Active Issue",
    domain: "context-reliability",
    playbookDomain: "customer-support",
    challenge: "token-bloat",
    goldenRule: "long-session-compression",
    antiPattern:
      "Passing full verbatim history of 48 turns covering a refund, a subscription question, and a payment update.",
    pattern:
      "Summarize earlier resolved turns into a narrative description. Preserve full verbatim message history only for the active, unresolved issue.",
    whenToUse: "Long support sessions covering multiple resolved + one active issue.",
    sourceRef: "Playbook: Compressing Long Sessions",
  },
  {
    id: "honor-immediate-escalation",
    title: "Honor Immediate Escalation (No Clarification)",
    domain: "context-reliability",
    playbookDomain: "customer-support",
    antiPattern:
      "Asking clarifying questions when a customer says 'I want a human NOW'.",
    pattern:
      "Honor explicit human-agent requests immediately without first attempting investigation. Distinct from policy-gap cases, which warrant context gathering before escalation.",
    whenToUse: "Customer explicitly demands escalation.",
    sourceRef: "Exam Guide Task 5.2",
  },
  {
    id: "ask-clarifying-identifier",
    title: "Ask for Additional Identifier on Multiple Matches",
    domain: "context-reliability",
    playbookDomain: "customer-support",
    antiPattern:
      "Heuristically selecting one customer when get_customer returns multiple matches.",
    pattern:
      "Instruct the agent to ask for additional identifiers (DOB, last 4 of card, email) when tool results return multiple matches.",
    whenToUse: "Customer lookup with ambiguous match results.",
    sourceRef: "Exam Guide Task 5.2",
  },
  {
    id: "structured-error-propagation",
    title: "Structured Error Propagation to Coordinator",
    domain: "context-reliability",
    playbookDomain: "multi-agent",
    antiPattern:
      "Subagent returns generic 'search unavailable' or empty results marked as success — coordinator can't make informed recovery decisions.",
    pattern:
      "Return structured error context: failure type, attempted query, partial results, alternative approaches. Coordinator can retry with modified query, try alternative approach, or proceed with partial results.",
    whenToUse: "Any subagent error in a multi-agent system.",
    sourceRef: "Exam Guide Sample Q8 + Task 5.3",
  },
  {
    id: "field-level-confidence-90",
    title: "Field-Level Confidence + 90% Threshold + Human Review",
    domain: "context-reliability",
    playbookDomain: "data-extraction",
    antiPattern:
      "Using aggregate accuracy metrics (97% overall) to decide automation — masks poor performance on specific document types or fields.",
    pattern:
      "Output field-level confidence scores calibrated with labeled validation sets. Automate extractions >90% confidence; route lower to human review. Validate accuracy by document type and field segment before deploying.",
    whenToUse: "Extraction pipelines deciding which records skip human review.",
    sourceRef: "Exam Guide Task 5.5 + Playbook: Calibrating Human-in-the-Loop",
  },
  {
    id: "claim-source-mapping",
    title: "Claim-Source Mapping (Preserve Provenance)",
    domain: "context-reliability",
    playbookDomain: "multi-agent",
    antiPattern:
      "Subagents output prose summaries; synthesis loses source attribution during compression.",
    pattern:
      "Require subagents to output structured claim-source mappings (source URLs, document names, relevant excerpts). Synthesis agent must preserve and merge these when combining findings.",
    whenToUse: "Research and synthesis workflows requiring citations.",
    sourceRef: "Exam Guide Task 5.6 + Playbook: Structured Intermediate Representations",
  },
  {
    id: "shared-vector-store",
    title: "Shared Vector Store (over Daisy-Chained Logs)",
    domain: "context-reliability",
    playbookDomain: "multi-agent",
    challenge: "token-bloat",
    antiPattern:
      "Daisy-chaining full conversation logs between subagents — scales token costs exponentially.",
    pattern:
      "Decouple state from invocation. Subagents index their outputs into a shared vector store. Subsequent agents use semantic search to retrieve only relevant prior findings. Survives pipeline crashes.",
    whenToUse: "Large multi-agent pipelines with many handoffs.",
    sourceRef: "Playbook: Shared Memory Architecture",
  },
  {
    id: "format-conversion-layer",
    title: "Format Conversion Layer (Structured Intermediates)",
    domain: "context-reliability",
    playbookDomain: "multi-agent",
    challenge: "accuracy",
    antiPattern:
      "Passing raw text from financial (tables) and news (prose) agents to synthesis — tables lose clarity, news loses narrative flow.",
    pattern:
      "Add a format conversion layer between subagents and synthesis. Standardizes outputs to a common JSON: { claim, evidence, source, confidence }. Synthesis renders different content types appropriately.",
    whenToUse: "Multi-agent synthesis combining heterogeneous output formats.",
    sourceRef: "Playbook: Structured Intermediate Representations",
  },
  {
    id: "parallelization-prompt-caching",
    title: "Parallelization + Prompt Caching for Latency",
    domain: "context-reliability",
    playbookDomain: "multi-agent",
    challenge: "latency",
    antiPattern:
      "Sequentially processing 12 legal precedents in 3+ minutes; sending the same 80K+ token context for each synthesis call.",
    pattern:
      "Spawn parallel subagents, each handling a subset. Enable prompt caching on the synthesis subagent when follow-up summaries repeatedly send the same accumulated findings.",
    whenToUse: "Independent items needing aggregation + repeated large-context calls.",
    sourceRef: "Playbook: Parallelization & Caching",
  },
];

export const PATTERN_BY_ID = Object.fromEntries(
  PATTERNS.map((p) => [p.id, p]),
) as Record<import("@/types").PatternId, Pattern>;

export const PATTERNS_BY_DOMAIN = PATTERNS.reduce(
  (acc, p) => {
    (acc[p.domain] ??= []).push(p);
    return acc;
  },
  {} as Record<import("@/types").DomainId, Pattern[]>,
);

import type { Question } from "@/types";

// Coverage-fill questions:
// - Backfills under-represented patterns (≤1 question previously)
// - Re-balances Domain weights (D1/D3/D4 were a few short of target)
// - Adds latency-tagged questions (the rarest challenge axis)
//
// Each question is a fresh production scenario — no template reuse from the
// base bank.

export const EXTRAS_QUESTIONS: Question[] = [
  // ── parallelization-prompt-caching (was 0) ────────────────────
  {
    id: "ex-pc-1",
    scenario: "multi-agent-research",
    domain: "context-reliability",
    taskRef: "5.1",
    playbookDomain: "multi-agent",
    patterns: ["parallelization-prompt-caching"],
    challenge: "latency",
    difficulty: 3,
    question:
      "Your synthesis subagent receives the same ~80K tokens of accumulated subagent findings every call as the conversation evolves through follow-up questions. Each call takes 40+ seconds, almost all of it spent re-processing the unchanged context. What's the right optimization?",
    options: {
      A: "Enable prompt caching on the synthesis subagent so the shared findings block becomes a cache hit on subsequent calls; only the variable follow-up question incurs full inference cost.",
      B: "Trim the findings to the most recent 20K tokens to reduce per-call latency.",
      C: "Move synthesis to a smaller model.",
      D: "Batch the follow-up questions and answer them all at once.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "When a large prefix is stable across calls, prompt caching turns it into a cache read — the dominant latency cost (re-processing the stable context) disappears.",
      distractors: {
        B: "Trimming loses information the synthesis needs and only partially addresses cost.",
        C: "Smaller models lose synthesis quality on dense findings; caching is a free latency win without that tradeoff.",
        D: "Batching introduces wait time across questions and breaks the interactive flow.",
      },
    },
  },
  {
    id: "ex-pc-2",
    scenario: "enterprise-knowledge-mgmt",
    domain: "context-reliability",
    taskRef: "5.1",
    playbookDomain: "multi-agent",
    patterns: ["parallelization-prompt-caching", "parallel-subagent-spawning"],
    challenge: "latency",
    difficulty: 3,
    question:
      "Your knowledge agent answers questions over a 200K-token internal handbook. Each question call sends the full handbook plus the new question. P50 latency is 25 seconds. What's the highest-leverage architecture change for repeat sessions?",
    options: {
      A: "Enable prompt caching on the handbook prefix; subsequent questions in the same session reuse the cached prefix and only pay for the per-question delta.",
      B: "Pre-embed the handbook into a vector store and switch entirely to RAG with top-k retrieval.",
      C: "Split the handbook into per-chapter calls and let the agent decide which to load.",
      D: "Run questions in parallel even when sequential.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Prompt caching directly attacks the cost: a stable 200K prefix turns into a cache read. Same call shape, dramatically lower latency, no architectural change required.",
      distractors: {
        B: "RAG is a valid alternative but a much bigger rewrite — and it discards full-context reasoning that the current pipeline may rely on.",
        C: "Chapter routing adds latency from the route decision and risks missing relevant context across chapters.",
        D: "Parallel processing helps when questions are independent — not the issue here (per-call cost is).",
      },
    },
  },

  // ── agentic-loop-stop-reason (was 1) ──────────────────────────
  {
    id: "ex-loop-1",
    scenario: "developer-tooling-agent",
    domain: "agentic-architecture",
    taskRef: "1.1",
    playbookDomain: "developer-productivity",
    patterns: ["agentic-loop-stop-reason"],
    difficulty: 2,
    question:
      "Your dev-tooling agent's custom loop occasionally exits prematurely when the model emits a tool_use call alongside a chatty 'Sure, let me check that...' text block in the same response. The loop sees the text and assumes completion. What's the structurally correct termination rule?",
    options: {
      A: 'Terminate only when `stop_reason === "end_turn"`. The presence or absence of assistant text content is not a completion signal — only stop_reason is.',
      B: "Strip any text content before checking; if only tool_use remains, continue.",
      C: "Cap the loop at 10 iterations regardless of stop_reason.",
      D: 'Look for phrases like "task complete" in the assistant text.',
    },
    correctAnswer: "A",
    explanation: {
      correct:
        '`stop_reason` is the deterministic API-level signal. "tool_use" → execute and continue; "end_turn" → done. Text content is incidental.',
      distractors: {
        B: "Conflates content presence with control flow — not the API contract.",
        C: "Caps are safety nets, not primary control.",
        D: "Parsing prose for completion is the documented anti-pattern.",
      },
    },
  },

  // ── named-session-resume (was 1) ──────────────────────────────
  {
    id: "ex-resume-1",
    scenario: "conversational-ai-patterns",
    domain: "agentic-architecture",
    taskRef: "1.7",
    playbookDomain: "customer-support",
    patterns: ["named-session-resume"],
    difficulty: 2,
    question:
      "A returning user identifies themselves and references the chatbot conversation from two days ago. The agent currently treats this as a new session, losing all prior context (their preferences, ongoing booking). How should resumption work?",
    options: {
      A: "Persist sessions with named identifiers tied to the authenticated user, and resume via `--resume <session-name>` (or the equivalent API) when the user is recognized — preserving the valid prior context.",
      B: "Always start fresh; users prefer no historical baggage.",
      C: "Replay the previous transcript turn by turn so the user can re-engage.",
      D: "Save just the last 10 messages to a database and use them as the system prompt for new sessions.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Named session resumption preserves valid prior context while letting you supply targeted updates (changed facts, new conditions). Best of both worlds.",
      distractors: {
        B: "Discards genuine context users rely on.",
        C: "Wastes turns and the agent still doesn't have structured prior state.",
        D: "Loses session structure (which turn was the user, which the agent) and arbitrarily truncates.",
      },
    },
  },

  // ── tool-splitting-vs-consolidation (was 1) ────────────────────
  {
    id: "ex-split-1",
    scenario: "developer-tooling-agent",
    domain: "tool-design-mcp",
    taskRef: "2.1",
    playbookDomain: "developer-productivity",
    patterns: ["tool-splitting-vs-consolidation"],
    difficulty: 2,
    question:
      "Your `manage_database(operation, ...)` tool accepts operation as one of {'create_table', 'add_column', 'drop_column', 'create_index'}. Agents pick the wrong operation ~12% of the time. The operation-arg-shape varies wildly per operation. Better design?",
    options: {
      A: "Split into purpose-specific tools — `create_table`, `add_column`, `drop_column`, `create_index` — each with its own parameter schema and a description that says when to use it vs the alternatives.",
      B: "Add stronger validation in `manage_database` that rejects mismatched arg shapes.",
      C: "Add few-shot examples in the system prompt for each operation.",
      D: "Combine into a single `execute_sql` tool that takes raw SQL.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Purpose-specific tools with their own schemas turn a brittle string-discriminator into proper tool selection. Each tool has a clear input contract.",
      distractors: {
        B: "Validation catches errors after the wrong selection; doesn't prevent it.",
        C: "Few-shot helps but doesn't fix the fundamental over-broad surface.",
        D: "Trades wrong-operation risk for SQL-injection / quality risk; not safer.",
      },
    },
  },

  // ── tool-choice-forced (was 1) ────────────────────────────────
  {
    id: "ex-forced-1",
    scenario: "claude-for-operations",
    domain: "tool-design-mcp",
    taskRef: "2.3",
    playbookDomain: "customer-support",
    patterns: ["tool-choice-forced"],
    challenge: "compliance",
    goldenRule: "tool-choice-enforcement",
    difficulty: 2,
    question:
      "Your incident-response agent must call `check_pager_duty_status` before invoking any remediation tool. Even with a strong system prompt, the agent occasionally skips this and acts directly. What's the API-level guarantee?",
    options: {
      A: 'Set `tool_choice: {"type": "tool", "name": "check_pager_duty_status"}` for the first call of every incident-response invocation. Subsequent turns can use `tool_choice: "auto"`.',
      B: "Add capital letters to the system prompt instruction.",
      C: "Run the remediation tool calls through an LLM guardrail that validates a prior status check happened.",
      D: 'Disable all remediation tools at session start and enable them only after a prior `check_pager_duty_status` succeeds.',
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Forced tool selection guarantees the first call. Combined with downstream sequence enforcement (option D variant), it's deterministic.",
      distractors: {
        B: "Prompt-emphasis still has a non-zero failure rate.",
        C: "Guardrails are LLMs themselves and non-deterministic.",
        D: "Dynamic tool enable/disable is operationally fragile — race conditions, missed enable signals; the API-level constraint is simpler and equivalent in guarantee for the first call.",
      },
    },
  },

  // ── tool-choice-any (was 1) ────────────────────────────────────
  {
    id: "ex-any-1",
    scenario: "structured-data-extraction",
    domain: "tool-design-mcp",
    taskRef: "2.3",
    playbookDomain: "data-extraction",
    patterns: ["tool-choice-any"],
    difficulty: 2,
    question:
      "Your extraction pipeline supports three document types — invoices, contracts, and receipts — each with its own extraction tool. The document type isn't known up front. Under `tool_choice: 'auto'`, the model sometimes returns a conversational 'I see this is a contract...' instead of calling any tool. How do you guarantee a tool call?",
    options: {
      A: "Set `tool_choice: 'any'` — forces the model to call some tool but still lets it pick the right one for the document.",
      B: "Pre-classify the document with a separate classifier model and force the specific tool.",
      C: "Set `tool_choice: 'auto'` and trust the model with a stricter system prompt.",
      D: "Wrap the API call in a retry loop that rejects text-only responses.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "`tool_choice: 'any'` guarantees a tool call while preserving the model's choice — exactly the right fit when you need structured output but the right tool depends on input.",
      distractors: {
        B: "Adds a classifier stage; valid but unnecessary complexity when `any` solves it.",
        C: "Prompts don't beat API-level constraints on call type.",
        D: "Treats the symptom instead of using the available API contract.",
      },
    },
  },

  // ── skill-context-fork (was 1) ─────────────────────────────────
  {
    id: "ex-fork-1",
    scenario: "developer-productivity",
    domain: "claude-code-workflows",
    taskRef: "3.2",
    playbookDomain: "developer-productivity",
    patterns: ["skill-context-fork"],
    challenge: "token-bloat",
    difficulty: 2,
    question:
      "You authored a `/audit-dependencies` skill that crawls the entire dependency tree, fetches CVE data per package, and produces a structured report. The intermediate exploration is ~8K tokens. Developers report main sessions slow down noticeably after invoking it. Frontmatter fix?",
    options: {
      A: "Add `context: fork` to the skill's SKILL.md frontmatter so the crawl runs in an isolated sub-agent context. Only the final structured report enters the main session.",
      B: "Set `verbose: false` to suppress intermediate output.",
      C: "Run `/compact` automatically after the skill exits.",
      D: 'Limit the skill\'s `allowed-tools` to read-only operations.',
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "`context: fork` runs the skill in a forked sub-agent. The main session never sees the verbose crawl — only the return value. This is the canonical fix for verbose-output skills.",
      distractors: {
        B: "Not a real frontmatter option.",
        C: "Compacting after the fact reclaims tokens but loses fidelity; fork prevents pollution entirely.",
        D: "`allowed-tools` is about safety, not context isolation.",
      },
    },
  },

  // ── explicit-criteria-over-vague (was 1) ───────────────────────
  {
    id: "ex-criteria-1",
    scenario: "structured-data-extraction",
    domain: "prompt-engineering",
    taskRef: "4.1",
    playbookDomain: "data-extraction",
    patterns: ["explicit-criteria-over-vague"],
    challenge: "accuracy",
    difficulty: 2,
    question:
      "Your contract-extraction prompt says: 'extract clauses that look important.' Reviewers report inconsistent inclusion — sometimes 'termination' is extracted, sometimes not. What rewrite improves precision the most?",
    options: {
      A: "Replace 'important' with explicit categorical criteria: 'Extract every clause whose section heading matches: termination, liability, payment terms, governing law, IP assignment, confidentiality, indemnification. Skip preambles and recitals.'",
      B: "Add 'be careful and thorough' to the prompt.",
      C: "Have the model self-rate clause importance and threshold at 0.7.",
      D: "Run extraction twice and union the results.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Vague criteria produce inconsistent results. Explicit categorical criteria (named sections) make inclusion deterministic.",
      distractors: {
        B: "Vague intensifier; doesn't define what 'important' means.",
        C: "LLM self-rating is poorly calibrated.",
        D: "Doubles cost without fixing the underlying ambiguity; may also union noise.",
      },
    },
  },

  // ── tool-use-json-schema (was 1) ────────────────────────────────
  {
    id: "ex-schema-1",
    scenario: "enterprise-knowledge-mgmt",
    domain: "prompt-engineering",
    taskRef: "4.3",
    playbookDomain: "multi-agent",
    patterns: ["tool-use-json-schema"],
    difficulty: 2,
    question:
      "Your knowledge agent's answers need to feed a downstream UI that expects a fixed JSON shape with `summary`, `citations[]`, and `confidence`. Prose-instruction-only attempts produce malformed JSON in ~7% of responses. What's the durable fix?",
    options: {
      A: "Define an `answer_question` tool whose input parameters are a JSON schema matching the required shape; read the structured arguments from the `tool_use` response. The API guarantees schema-valid output.",
      B: "Add 'return valid JSON' three times in the system prompt.",
      C: "Post-process responses with a regex/jq pipeline that normalizes the JSON.",
      D: "Switch to a larger model.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Tool use with a JSON schema makes structurally invalid JSON impossible — the API enforces the shape. This is the right architectural answer to recurring format failures.",
      distractors: {
        B: "Prompt repetition doesn't make probabilistic JSON deterministic.",
        C: "Regex fixers silently corrupt data on edge cases.",
        D: "Even strong models occasionally produce malformed JSON in prose; tool use eliminates the class.",
      },
    },
  },

  // ── resilient-catch-all-enum (was 1) ────────────────────────────
  {
    id: "ex-enum-1",
    scenario: "long-document-processing",
    domain: "prompt-engineering",
    taskRef: "4.3",
    playbookDomain: "data-extraction",
    patterns: ["resilient-catch-all-enum"],
    challenge: "accuracy",
    difficulty: 2,
    question:
      "Your contract-clause schema uses `clause_type: enum['termination', 'liability', 'ip', 'payment']`. New contracts keep introducing types like 'force majeure', 'arbitration', 'data processing addendum'. Continuously expanding the enum becomes a maintenance burden. Better schema?",
    options: {
      A: "Add `'other'` to the enum plus a `clause_type_detail: string` field. Unknown types still validate as `{clause_type: 'other', clause_type_detail: 'force majeure'}` instead of failing.",
      B: "Change `clause_type` to a free-form string with no enum.",
      C: "Maintain a registry the schema reads from on every validation.",
      D: "Reject contracts with unknown clause types and route to a human.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "A catch-all enum with a detail string captures the long tail without breaking validation. Schema evolves gracefully.",
      distractors: {
        B: "Loses validation benefits; no constraint on `clause_type`.",
        C: "Runtime-mutable enum is operationally fragile.",
        D: "Rejects valid data because of schema rigidity — wrong tradeoff.",
      },
    },
  },

  // ── schema-redundancy-totals (was 1) ────────────────────────────
  {
    id: "ex-redundancy-1",
    scenario: "structured-data-extraction",
    domain: "prompt-engineering",
    taskRef: "4.4",
    playbookDomain: "data-extraction",
    patterns: ["schema-redundancy-totals"],
    challenge: "accuracy",
    difficulty: 3,
    question:
      "Your purchase-order extraction validates each field but ~9% of POs ship downstream with subtotals that don't sum to the grand total — pure OCR errors that pass schema validation because each field is individually well-formed. How do you catch the discrepancy?",
    options: {
      A: "Add both `calculated_subtotals_sum` (model sums line items) and `stated_grand_total` (extracted from page); flag for human review when they mismatch.",
      B: "Re-extract every PO twice and trust if both agree.",
      C: "Discard POs with low model confidence.",
      D: "Add tighter min/max ranges to each numeric field.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Two derivations of the same fact (calculated vs stated) catch semantic errors that single-field validation can't.",
      distractors: {
        B: "Doubles cost and doesn't catch consistent-direction OCR errors that recur.",
        C: "Confidence is poorly calibrated for transcription errors.",
        D: "Range checks don't detect summation mismatches.",
      },
    },
  },

  // ── null-handling-instruction (was 1) ───────────────────────────
  {
    id: "ex-null-1",
    scenario: "long-document-processing",
    domain: "prompt-engineering",
    taskRef: "4.2",
    playbookDomain: "data-extraction",
    patterns: ["null-handling-instruction"],
    difficulty: 2,
    question:
      "Your research-paper extraction schema includes an optional `funding_source` field. When the paper doesn't mention funding, the model invents plausible sources like 'NIH' or 'NSF' in ~6% of cases instead of returning null. Schema-level the field is already nullable. What prompting fix?",
    options: {
      A: "Add an explicit instruction: 'If funding_source is not directly stated in the paper, return null. Do not infer from author affiliation.' Reinforce with 1-2 few-shot examples of null returns.",
      B: "Add 'be honest' to the system prompt.",
      C: "Set temperature=0.",
      D: "Make the field required and route to humans whenever it's missing.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Nullable schema fields permit null but don't compel it. Explicit instructions + few-shot examples teach the model to prefer null over plausible inference.",
      distractors: {
        B: "Vague exhortation doesn't change the inference vs null choice.",
        C: "Temperature isn't the source of plausibility-bias.",
        D: "Routes every non-mentioning paper to humans — operationally absurd.",
      },
    },
  },

  // ── Extra: parallel-subagent-spawning + latency (a thin spot) ──
  {
    id: "ex-parallel-1",
    scenario: "code-execution-agent",
    domain: "agentic-architecture",
    taskRef: "1.3",
    patterns: ["parallel-subagent-spawning"],
    challenge: "latency",
    difficulty: 2,
    question:
      "Your code-execution agent runs the user's submission against 24 test cases. Currently each test case is dispatched as a separate sequential subagent call; end-to-end takes ~90s. The test cases are independent. What's the dominant latency fix?",
    options: {
      A: "Emit all 24 `Task` tool calls in a single coordinator response so subagents run in parallel. End-to-end drops to roughly the slowest single test case plus aggregation.",
      B: "Reduce the number of test cases to 12 of the most-discriminating ones.",
      C: "Run tests on a smaller, faster model.",
      D: "Batch the 24 tests into a single prompt and have one subagent run them all.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Spawning parallel subagents in one coordinator response is the canonical parallelism primitive. Independent work in parallel reduces wall time to max(individual_latency).",
      distractors: {
        B: "Cuts coverage to mask a parallelism gap.",
        C: "Reduces per-test latency but the dominant cost is sequential dispatch.",
        D: "Mixes 24 unrelated contexts in one prompt — attention dilution and harder error attribution.",
      },
    },
  },
];

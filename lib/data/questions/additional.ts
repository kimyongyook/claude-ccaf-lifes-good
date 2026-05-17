import type { Question } from "@/types";

// Questions for the 7 additional scenarios reported by exam takers
// (agent-tool-design, long-document-processing, claude-for-operations,
// conversational-ai-patterns, enterprise-knowledge-mgmt,
// developer-tooling-agent, code-execution-agent).
// These re-test the same Playbook patterns under different surface contexts —
// exactly the resilience the live exam stresses.

export const ADDITIONAL_QUESTIONS: Question[] = [
  // ── Agent Tool Design ────────────────────────────────────────────
  {
    id: "atd-q1",
    scenario: "agent-tool-design",
    domain: "tool-design-mcp",
    taskRef: "2.1",
    playbookDomain: "multi-agent",
    patterns: ["tool-splitting-vs-consolidation"],
    difficulty: 2,
    question:
      "Your generic `analyze_document(doc, mode)` tool with `mode: 'extract' | 'summarize' | 'verify'` shows ~15% misrouting — the agent picks `summarize` when it should `extract`. Mode is decided by a single string parameter. What's the higher-leverage redesign?",
    options: {
      A: "Split into three purpose-specific tools — `extract_data_points`, `summarize_content`, `verify_claim_against_source` — each with its own description, input/output contract, and clear 'when to use this' boundary.",
      B: 'Add a "mode required" assertion in the tool implementation that errors when ambiguous.',
      C: "Use few-shot examples to disambiguate the mode parameter.",
      D: 'Add "modes are mutually exclusive — choose carefully" to the tool description.',
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Splitting generic into purpose-specific tools turns a string-parameter classification into tool-selection — which the model is much better at when descriptions are clear.",
      distractors: {
        B: "Asserts don't fix the upstream selection error.",
        C: "Patches a fundamentally over-broad surface.",
        D: "Hint text doesn't constrain the input space.",
      },
    },
  },
  {
    id: "atd-q2",
    scenario: "agent-tool-design",
    domain: "tool-design-mcp",
    taskRef: "2.3",
    playbookDomain: "multi-agent",
    patterns: ["scoped-tool-access"],
    difficulty: 2,
    question:
      "An agent has access to 18 tools; selection reliability is poor (~70% correct on simple cases). What's the most reliable architectural fix?",
    options: {
      A: "Restrict each agent's tool set to only the tools relevant to its role (typically 4-6). Use specialized sub-agents with their own scoped tool sets if cross-domain capability is needed.",
      B: "Add 'choose carefully' to the system prompt.",
      C: "Use a larger model that can handle 18 tools.",
      D: "Reorder the tools in the API call so most-used appears first.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Tool count beyond 4-6 measurably degrades selection. Scoped access by role is the principle of least privilege applied to agent design.",
      distractors: {
        B: 'Prompt-level reminders don\'t reduce the decision space.',
        C: "Model size helps modestly; structural scoping helps much more.",
        D: "Order isn't a strong selection signal vs description quality.",
      },
    },
  },
  {
    id: "atd-q3",
    scenario: "agent-tool-design",
    domain: "tool-design-mcp",
    taskRef: "2.2",
    playbookDomain: "multi-agent",
    patterns: ["structured-error-iserror"],
    difficulty: 2,
    question:
      "You designed a `search_knowledge_base` tool. Three failure modes occur: rate-limit (transient), invalid query syntax (validation), policy-restricted source (permission). How do you communicate these so the agent reacts appropriately?",
    options: {
      A: 'Return `{ isError: true, errorCategory: "transient"|"validation"|"permission", isRetryable: true|false, message: ... }` so the agent can retry transients, fix validation, and surface permission errors to the user.',
      B: 'Always return the string "Error: please try again."',
      C: "Throw exceptions per category; let the framework decide.",
      D: "Return `null` and log the error server-side.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Structured error metadata with category + retryability is what enables intelligent recovery — retry transients, don't retry permissions, surface validations to the caller.",
      distractors: {
        B: "Generic strings give the agent nothing to discriminate on.",
        C: "Exceptions crash the loop; structured errors keep it alive.",
        D: "`null` hides the failure; the agent assumes success with no data.",
      },
    },
  },
  {
    id: "atd-q4",
    scenario: "agent-tool-design",
    domain: "tool-design-mcp",
    taskRef: "2.3",
    playbookDomain: "multi-agent",
    patterns: ["tool-choice-any"],
    difficulty: 2,
    question:
      "Your extraction pipeline supports several document types, each with its own extraction tool. Document type isn't known in advance. With `tool_choice: 'auto'`, the model sometimes returns a conversational explanation instead of calling any tool. What change guarantees a tool call?",
    options: {
      A: "Set `tool_choice: 'any'` to force the model to call some extraction tool. Let the model still choose which one based on the document content.",
      B: "Set `tool_choice: 'auto'` and add 'always call a tool' to the system prompt.",
      C: "Pre-classify the document type with a classifier and force the specific tool with `tool_choice: {type: tool, name: ...}`.",
      D: "Wrap the API call in a try/retry loop; reject responses without `tool_use`.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        '`tool_choice: "any"` guarantees a tool call (any tool) without dictating which — appropriate when you want structured output but the right tool depends on input.',
      distractors: {
        B: "Prompt instructions don't beat API-level constraints.",
        C: "Adds a pre-classifier; valid but unnecessary complexity when `any` suffices.",
        D: "Retry loops handle the symptom, not the underlying API contract.",
      },
    },
  },
  {
    id: "atd-q5",
    scenario: "agent-tool-design",
    domain: "tool-design-mcp",
    taskRef: "2.4",
    playbookDomain: "multi-agent",
    patterns: ["mcp-project-vs-user-scope"],
    difficulty: 1,
    question:
      "You're configuring an MCP server (`internal-docs-mcp`) that your whole team needs. It requires an API token. Where do credentials and config belong?",
    options: {
      A: 'Project-scoped `.mcp.json` committed to version control, with environment variable expansion (e.g., `${INTERNAL_DOCS_TOKEN}`) so the secret stays out of git.',
      B: "User-scoped `~/.claude.json`, each teammate adds their own token.",
      C: "Hard-code the token in the `.mcp.json` and `.gitignore` the file.",
      D: "An init script that copies a template to the home directory on first run.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Project-scoped `.mcp.json` distributes config via VCS; env var expansion keeps secrets out of git. Standard team pattern.",
      distractors: {
        B: "User-scoped breaks 'everyone has it on clone' — defeats the purpose of team sharing.",
        C: "Risk of accidental commit; defeats the central-config benefit.",
        D: "Init scripts add operational friction and don't ensure consistency.",
      },
    },
  },
  {
    id: "atd-q6",
    scenario: "agent-tool-design",
    domain: "tool-design-mcp",
    taskRef: "2.1",
    playbookDomain: "multi-agent",
    patterns: ["tool-description-quality"],
    difficulty: 2,
    question:
      "Your tool `analyze_content` and a teammate's `extract_data` have overlapping descriptions; the agent occasionally picks the wrong one. What's the minimum-effort, maximum-impact fix?",
    options: {
      A: "Rewrite each tool's description to include: purpose, exact input format, output structure, example queries, and a 'use this vs the other' contrast line.",
      B: "Rename them to `tool1` and `tool2` and let the description carry all the differentiation.",
      C: "Merge them into one tool with a `mode` parameter.",
      D: "Prefer the alphabetically-first tool by reordering them in the API.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Descriptions are the primary mechanism for selection. Including a comparative line ('use this when X, prefer extract_data when Y') eliminates the overlap directly.",
      distractors: {
        B: "Stripping naming context makes selection harder, not easier.",
        C: "Generic merges create the exact selection problem you just fixed.",
        D: "Order isn't a reliable selection signal.",
      },
    },
  },
  {
    id: "atd-q7",
    scenario: "agent-tool-design",
    domain: "agentic-architecture",
    taskRef: "1.5",
    playbookDomain: "multi-agent",
    patterns: ["pre-tool-use-intercept-hook"],
    challenge: "compliance",
    goldenRule: "app-layer-intercept",
    difficulty: 3,
    question:
      "Your `transfer_funds(amount, account)` tool has a $10,000 cap. Despite explicit system prompt rules, the agent transferred $12,500 once in production. How do you architecturally guarantee the cap?",
    options: {
      A: "Implement a pre-tool-use intercept hook that inspects the tool call arguments server-side; block calls exceeding the cap and route to escalation, regardless of what the model decided.",
      B: "Repeat the cap rule 5 times in the system prompt with emphatic language.",
      C: "Train a guardrail model to filter the agent's tool calls.",
      D: "Move the cap check inside the tool implementation as the first line.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Compliance must not depend on model discretion. An application-layer intercept makes the policy a property of the system, not the prompt. (Option D is good defense in depth but the intercept layer is the architectural answer.)",
      distractors: {
        B: "Prompts have a non-zero failure rate; this is the documented failure mode.",
        C: "A model guardrail is still a model — non-deterministic.",
        D: "Tool-level checks are good practice (defense in depth) but A is the canonical architectural pattern; D alone still relies on calling the tool, while A intercepts at the orchestration layer.",
      },
    },
  },

  // ── Long Document Processing ─────────────────────────────────────
  {
    id: "ldp-q1",
    scenario: "long-document-processing",
    domain: "context-reliability",
    taskRef: "5.1",
    playbookDomain: "data-extraction",
    patterns: ["tool-context-pruning"],
    challenge: "token-bloat",
    difficulty: 2,
    question:
      'You\'re extracting clauses from 200-page contracts. The "lost in the middle" effect drops accuracy on middle-positioned clauses ~12 points vs first/last. What strategy mitigates this without re-architecting the pipeline?',
    options: {
      A: "Chunk the document into manageable sections, process each individually, then run a synthesis pass — turns 'middle of one giant context' into 'either-end of many smaller contexts.'",
      B: "Use a model with a larger context window.",
      C: "Repeat the document twice in the prompt to dilute position effects.",
      D: "Increase temperature for middle-positioned content.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Chunking + synthesis converts position-sensitive long-context into multiple position-safe short-contexts. Standard mitigation for lost-in-the-middle.",
      distractors: {
        B: "Larger windows still exhibit lost-in-the-middle.",
        C: "Doubling content multiplies token cost without resolving the attention curve.",
        D: "Temperature doesn't affect attention distribution.",
      },
    },
  },
  {
    id: "ldp-q2",
    scenario: "long-document-processing",
    domain: "prompt-engineering",
    taskRef: "4.6",
    playbookDomain: "data-extraction",
    patterns: ["multi-pass-review"],
    difficulty: 3,
    question:
      "After extracting clauses from chunks, your synthesis pass produces inconsistent cross-clause analyses — sometimes the precedence between clauses is misread. What architectural change helps?",
    options: {
      A: "Run a separate cross-document integration pass focused only on inter-clause relationships, with all clauses already extracted in structured form, rather than mixing extraction and integration in one pass.",
      B: "Re-run synthesis 3 times and majority-vote.",
      C: "Send the entire document to synthesis instead of just extracted clauses.",
      D: "Skip synthesis and let downstream code handle relationships.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Per-pass focus matters. Extraction passes pull individual facts; an integration pass with structured intermediates reasons about relationships without re-doing extraction.",
      distractors: {
        B: "Voting hides inconsistencies; doesn't fix the underlying mixed-concern pass.",
        C: "Re-introduces all the long-context attention problems extraction solved.",
        D: "Pushes complex semantic work into rigid code.",
      },
    },
  },
  {
    id: "ldp-q3",
    scenario: "long-document-processing",
    domain: "context-reliability",
    taskRef: "5.1",
    playbookDomain: "data-extraction",
    patterns: ["narrative-summary-active-verbatim"],
    challenge: "token-bloat",
    goldenRule: "long-session-compression",
    difficulty: 2,
    question:
      "An iterative session has refined 4 sections of a 300-page document. The user is now editing section 5; the prior 4 sections of conversation are consuming most of the context. What compression keeps section 5 work precise?",
    options: {
      A: "Compress sections 1-4 into a narrative summary of decisions made; keep section 5's working messages verbatim.",
      B: "Drop sections 1-4 entirely.",
      C: "Truncate the oldest 50% of messages.",
      D: "Apply progressive summarization every 10 turns.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Narrative summary for resolved work + verbatim for active work is the standard long-session pattern. Decisions don't need precise wording; active editing does.",
      distractors: {
        B: "Decisions in 1-4 may affect 5 (e.g., terminology, references).",
        C: "Mechanical truncation often slices through critical context.",
        D: "Same problem at smaller intervals.",
      },
    },
  },
  {
    id: "ldp-q4",
    scenario: "long-document-processing",
    domain: "prompt-engineering",
    taskRef: "4.4",
    playbookDomain: "data-extraction",
    patterns: ["format-only-retry-fail-fast"],
    difficulty: 2,
    question:
      'A clause extraction returns `null` for "governing_law" on 8% of contracts. Retrying with the same prompt doesn\'t change the outcome. Investigation shows those contracts genuinely don\'t state a governing law — the field references an external schedule not attached. What\'s the right behavior?',
    options: {
      A: "Detect the missing-information pattern (vs format error) and fail fast — flag the record for human handling with the reason ('not stated in attached document').",
      B: "Retry up to 10 times with different temperatures.",
      C: "Default to a country based on the contract's address.",
      D: "Switch to a stronger extraction model.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Retries help with format/structural errors. Missing source information cannot be recovered by retrying; the right behavior is to fail fast and flag.",
      distractors: {
        B: "More retries on missing data wastes cost.",
        C: "Defaulting silently corrupts data.",
        D: "Stronger models can't extract what isn't there.",
      },
    },
  },
  {
    id: "ldp-q5",
    scenario: "long-document-processing",
    domain: "context-reliability",
    taskRef: "5.6",
    playbookDomain: "data-extraction",
    patterns: ["claim-source-mapping"],
    difficulty: 3,
    question:
      "Your contract analysis system answers questions about clauses, but answers sometimes can't be traced back to their source clause. How do you architect for trustworthy attribution?",
    options: {
      A: "Require the extraction step to produce `{claim, clause_id, page, excerpt}` mappings; the question-answering step must reference these mappings, surfacing the clause_id alongside each answer.",
      B: 'Ask the model in the prompt to "always cite the source clause."',
      C: "Re-extract from the source document on every question.",
      D: "Switch to a model with stronger attribution capability.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Attribution must be a property of the data structure flowing through the pipeline. Once claims are detached from sources, no prompt can reliably reattach them.",
      distractors: {
        B: "Prompts to 'cite' are unreliable without structured input to cite from.",
        C: "Re-extraction is expensive and still discards attribution unless structured.",
        D: "Model strength doesn't restore lost provenance.",
      },
    },
  },
  {
    id: "ldp-q6",
    scenario: "long-document-processing",
    domain: "agentic-architecture",
    taskRef: "1.6",
    playbookDomain: "data-extraction",
    patterns: ["prompt-chaining-vs-adaptive"],
    difficulty: 2,
    question:
      "A 500-page document needs to be processed end-to-end with a predictable structure (introduction, body, conclusion). What decomposition pattern fits?",
    options: {
      A: "Fixed prompt chaining: section identification → per-section extraction → cross-section integration. Predictable shape allows predictable pipeline.",
      B: "Adaptive decomposition: discover what's in the document, then plan.",
      C: "Single-pass with the entire document.",
      D: "Parallel subagents, one per page.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "When document shape is predictable, fixed chaining is more efficient and reliable than adaptive decomposition.",
      distractors: {
        B: "Adaptive is for open-ended discovery; overkill here.",
        C: "Lost-in-the-middle + token cost.",
        D: "Per-page parallel ignores section context and is excessive.",
      },
    },
  },
  {
    id: "ldp-q7",
    scenario: "long-document-processing",
    domain: "context-reliability",
    taskRef: "5.5",
    playbookDomain: "data-extraction",
    patterns: ["field-level-confidence-90"],
    difficulty: 3,
    question:
      "After extracting fields from contracts at scale, you want to route only the lowest-confidence extractions to lawyer review. The model emits field-level confidence scores. What's the calibration step you must not skip?",
    options: {
      A: "Validate calibration on a labeled sample: ensure model-reported confidence correlates with empirical accuracy by document type and field, not just in aggregate, before trusting it for routing.",
      B: "Trust the confidence values directly; they're produced by the same model that's competent at the task.",
      C: "Use the model's perplexity instead of self-reported confidence.",
      D: "Threshold by document length, not confidence.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Self-reported confidence is often miscalibrated, especially across segments (some document types are systematically over- or under-confident). Calibrate against a labeled set before routing.",
      distractors: {
        B: "Self-reported confidence without calibration is unreliable.",
        C: "Perplexity isn't exposed and is a different signal.",
        D: "Length is a weak proxy at best.",
      },
    },
  },

  // ── Claude for Operations ────────────────────────────────────────
  {
    id: "ops-q1",
    scenario: "claude-for-operations",
    domain: "agentic-architecture",
    taskRef: "1.4",
    playbookDomain: "customer-support",
    patterns: ["programmatic-prerequisite-gate"],
    challenge: "compliance",
    goldenRule: "app-layer-intercept",
    difficulty: 3,
    question:
      "Your on-call agent can execute remediation actions (`restart_service`, `roll_back_deploy`). Policy requires the agent to first call `check_incident_status` to confirm an open incident exists. Currently the agent occasionally skips this and acts on stale alerts. How do you guarantee the gate?",
    options: {
      A: "Implement a programmatic prerequisite: block `restart_service` / `roll_back_deploy` at the application layer until `check_incident_status` returns an open incident ID for the action's scope.",
      B: "Add the prerequisite to the system prompt with explicit examples.",
      C: "Train the agent on prior incident logs so it learns the pattern.",
      D: "Have the agent self-verify before each action.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Operational guarantees must be programmatic. Prerequisite gates at the application layer make the policy a property of the system.",
      distractors: {
        B: "Prompts fail ~3% of the time even with examples — unacceptable for ops.",
        C: "Training-based behavior is non-deterministic.",
        D: "Self-verification is the same probabilistic failure mode.",
      },
    },
  },
  {
    id: "ops-q2",
    scenario: "claude-for-operations",
    domain: "agentic-architecture",
    taskRef: "1.4",
    playbookDomain: "customer-support",
    patterns: ["structured-summary-handoff"],
    difficulty: 2,
    question:
      "Your on-call agent escalates incidents to a human on-call engineer when remediation fails. Engineers complain that the page lacks the decision context. What handoff payload should the escalation include?",
    options: {
      A: "Structured summary: `{ incident_id, services_affected, attempted_actions, error_traces, current_state, recommended_next_step }` — fields the human can scan in seconds.",
      B: "The agent's full chain-of-thought reasoning so the engineer can audit it.",
      C: "A natural-language paragraph summarizing the incident.",
      D: "A link to the agent's conversation history.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Structured summaries surface decision-ready fields. On-call engineers triage in seconds; prose and full transcripts add reading overhead during high-pressure moments.",
      distractors: {
        B: "Chain-of-thought is for debugging the agent, not aiding the engineer.",
        C: "Prose varies in quality; can't be queried/routed.",
        D: "Transcripts require time the engineer doesn't have during an incident.",
      },
    },
  },
  {
    id: "ops-q3",
    scenario: "claude-for-operations",
    domain: "context-reliability",
    taskRef: "5.2",
    playbookDomain: "customer-support",
    patterns: ["honor-immediate-escalation"],
    difficulty: 1,
    question:
      "A user invokes the on-call agent and says 'page the human on-call NOW.' The agent currently asks 'can you confirm the severity level first?' This delays escalation. What's the right behavior?",
    options: {
      A: "Honor explicit human-handoff requests immediately, without first asking clarifying questions. Escalation includes whatever context is already gathered.",
      B: "Confirm severity to avoid waking the on-call for low-severity issues.",
      C: "Ask for additional details to enrich the handoff payload.",
      D: "Apply policy-gap analysis before deciding to escalate.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Explicit user requests for escalation must be honored immediately. Investigation can happen after handoff if needed; delaying is a customer-experience and reliability failure.",
      distractors: {
        B: "Severity confirmation is the on-call's call, not the agent's gating step.",
        C: "Adds delay against an explicit, urgent request.",
        D: "Policy-gap is for ambiguous cases, not explicit requests.",
      },
    },
  },
  {
    id: "ops-q4",
    scenario: "claude-for-operations",
    domain: "context-reliability",
    taskRef: "5.3",
    playbookDomain: "customer-support",
    patterns: ["structured-error-propagation"],
    difficulty: 2,
    question:
      "A monitoring tool subagent times out while gathering metrics for an incident response. How should the failure be surfaced to the coordinator agent?",
    options: {
      A: "Return structured error context: `{ failure_type: 'timeout', attempted_query, partial_metrics, alternative_sources }` so the coordinator can decide to retry, try an alternative metrics source, or proceed with partial data.",
      B: "Suppress the error and return `{}` so the workflow continues.",
      C: "Terminate the entire incident response workflow on subagent failure.",
      D: "Retry indefinitely until the metrics tool responds.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Structured errors with alternatives enable intelligent coordinator recovery. The coordinator gains the information to make a routing decision.",
      distractors: {
        B: "Hides failure as success — the worst outcome during an incident.",
        C: "Terminating during an active incident is operationally unacceptable.",
        D: "Indefinite retry blocks the entire response.",
      },
    },
  },
  {
    id: "ops-q5",
    scenario: "claude-for-operations",
    domain: "agentic-architecture",
    taskRef: "1.5",
    playbookDomain: "customer-support",
    patterns: ["post-tool-use-hook"],
    difficulty: 2,
    question:
      "Three of your monitoring tools return CPU values in different units (one in percent, one in cores, one in millicores). The agent occasionally compares them directly, producing nonsensical alerts. Where should normalization happen?",
    options: {
      A: "Implement a `PostToolUse` hook that normalizes all CPU readings to a single unit (percent of allocation) before the model sees them.",
      B: "Add the units to each tool's documentation and let the agent reason.",
      C: "Tell the agent in the system prompt to always check units.",
      D: "Use a model with better unit-conversion capability.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Format/unit normalization is deterministic, application-layer work. PostToolUse hooks remove the bug class entirely.",
      distractors: {
        B: "Documentation requires the agent to remember; not deterministic.",
        C: "Prompt-level reminders fail occasionally.",
        D: "Model strength can't compensate for inconsistent inputs structurally.",
      },
    },
  },
  {
    id: "ops-q6",
    scenario: "claude-for-operations",
    domain: "context-reliability",
    taskRef: "5.1",
    playbookDomain: "customer-support",
    patterns: ["filter-stale-tool-results"],
    difficulty: 3,
    question:
      "During a 2-hour incident response, the agent's context contains stale `lookup_service_status` results from earlier checks. The agent quotes 'service degraded' even though it's been recovered for 30 minutes. How should resumption/long sessions handle this?",
    options: {
      A: "Implement programmatic filtering: when a session extends beyond a freshness threshold (e.g., 15 minutes since the result), drop `tool_result` payloads, forcing re-fetch on the next reference.",
      B: "Have the agent ask the user every 5 minutes if the situation has changed.",
      C: "Use temperature=0 so quotes are consistent.",
      D: "Truncate the oldest 50% of messages on schedule.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Stale tool results are the root cause — the model treats them as fresh truth. Programmatic filtering forces re-fetch.",
      distractors: {
        B: "Shifts the responsibility to the user; doesn't fix the agent's reliance on stale data.",
        C: "Temperature doesn't address staleness.",
        D: "Truncating message history doesn't specifically target stale tool data.",
      },
    },
  },
  {
    id: "ops-q7",
    scenario: "claude-for-operations",
    domain: "prompt-engineering",
    taskRef: "4.5",
    playbookDomain: "customer-support",
    patterns: ["batch-api-routing"],
    challenge: "cost",
    goldenRule: "batch-routing",
    difficulty: 2,
    question:
      "Your post-mortem analysis job runs nightly across the past 24h of incidents to surface trends. Real-time API costs are growing. What's the appropriate routing change?",
    options: {
      A: "Switch the nightly post-mortem job to the Message Batches API — latency-tolerant analysis at 50% cost.",
      B: "Keep real-time; post-mortems are operationally important.",
      C: "Cache responses to reduce repeated calls.",
      D: "Move to a cheaper model.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Nightly post-mortem analysis is the canonical batch profile — latency-tolerant, recurring, high volume.",
      distractors: {
        B: "'Important' doesn't equal 'must be real-time'. Latency tolerance is what matters.",
        C: "Caching helps repeated queries but doesn't change the per-call API mode.",
        D: "Orthogonal axis.",
      },
    },
  },

  // ── Conversational AI Patterns ───────────────────────────────────
  {
    id: "cai-q1",
    scenario: "conversational-ai-patterns",
    domain: "context-reliability",
    taskRef: "5.1",
    playbookDomain: "customer-support",
    patterns: ["narrative-summary-active-verbatim"],
    challenge: "token-bloat",
    goldenRule: "long-session-compression",
    difficulty: 2,
    question:
      "Your travel-booking chatbot has a 60-turn conversation covering hotel selection (resolved), flight selection (resolved), and now car rental (active). Approaching context limits. What compression preserves the active task quality?",
    options: {
      A: "Narrative-summarize the hotel and flight resolutions; keep the car-rental turns verbatim.",
      B: "Drop all but the last 20 turns.",
      C: "Summarize equally across all 60 turns.",
      D: "Switch to a larger context model mid-conversation.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Resolved decisions can be narrative-compressed without losing the active task's precise wording. This is the canonical pattern.",
      distractors: {
        B: "May drop critical decisions (e.g., the user's flight selection that affects car rental timing).",
        C: "Smears active-task details indiscriminately.",
        D: "Postpones the problem and breaks mid-conversation.",
      },
    },
  },
  {
    id: "cai-q2",
    scenario: "conversational-ai-patterns",
    domain: "context-reliability",
    taskRef: "5.2",
    playbookDomain: "customer-support",
    patterns: ["ask-clarifying-identifier"],
    difficulty: 2,
    question:
      'When users say "my flight" your booking agent has to identify which one (some users have multiple upcoming). Currently it picks the soonest. ~5% wrong-flight changes result. Fix?',
    options: {
      A: 'Have the agent ask a clarifying question when multiple matches exist: "I see two upcoming flights for you — Tokyo on the 12th or Seoul on the 18th. Which one?"',
      B: "Always pick the soonest flight; it's almost always what users mean.",
      C: "Use ML to predict the most likely intended flight from prior bookings.",
      D: "Fuzzy-match the user's recent utterances against flight metadata.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Ambiguous identity in financial/booking contexts is exactly when to ask, not guess. Low-cost question prevents high-cost wrong-flight changes.",
      distractors: {
        B: "5% wrong-flight changes is the failing heuristic.",
        C: "Adds infra/cost without addressing the underlying ambiguity.",
        D: "Heuristics over real identity confirmation; still wrong sometimes.",
      },
    },
  },
  {
    id: "cai-q3",
    scenario: "conversational-ai-patterns",
    domain: "prompt-engineering",
    taskRef: "4.2",
    playbookDomain: "customer-support",
    patterns: ["few-shot-ambiguous-cases"],
    difficulty: 2,
    question:
      'Users sometimes say things like "I want to change my plan." Your agent inconsistently routes between subscription-change and reservation-change. Detailed prose rules don\'t fix the inconsistency. What helps?',
    options: {
      A: "Add 3-4 few-shot examples covering ambiguous phrasings, showing the disambiguation path (asking 'which kind of plan?' or matching to recent context).",
      B: "Set a stricter system prompt with capitalized rules.",
      C: "Build a separate intent classifier.",
      D: "Force the model to always ask 'subscription or reservation?'",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Few-shot examples of ambiguous cases are the highest-leverage tool for routing reliability. They demonstrate the disambiguation strategy.",
      distractors: {
        B: "Emphatic prompts don't solve the underlying ambiguity.",
        C: "Over-engineering when prompt-level work suffices.",
        D: "Annoying for users in the cases where context already disambiguates.",
      },
    },
  },
  {
    id: "cai-q4",
    scenario: "conversational-ai-patterns",
    domain: "agentic-architecture",
    taskRef: "1.4",
    playbookDomain: "customer-support",
    patterns: ["structured-summary-handoff"],
    difficulty: 2,
    question:
      "Your bot escalates to a human agent when a user becomes frustrated. The human receives the raw chat log. They miss the actual decision context in the first 30 seconds. What payload format helps?",
    options: {
      A: "Structured summary at handoff: `{ user_id, problem, attempted_resolutions, current_state, frustration_signal, recommended_action }`. Transcript remains accessible if needed.",
      B: "Reformat the chat log to highlight emotional moments.",
      C: "Send the last 5 turns only.",
      D: "Pass a 2-sentence prose summary.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Structured handoff surfaces decision-ready fields. Human scans the summary in seconds; transcript is for context only when needed.",
      distractors: {
        B: "Highlighting emotion doesn't surface the underlying problem.",
        C: "May miss the original problem if conversation drifted.",
        D: "Prose is variable quality and not parseable for queue routing.",
      },
    },
  },
  {
    id: "cai-q5",
    scenario: "conversational-ai-patterns",
    domain: "context-reliability",
    taskRef: "5.1",
    playbookDomain: "customer-support",
    patterns: ["filter-stale-tool-results"],
    difficulty: 3,
    question:
      'A booking bot session was idle for 3 hours. On resumption it says "your flight is still on schedule" — but that came from a `flight_status` call 3 hours ago and conditions have changed. What\'s the right session-resumption strategy?',
    options: {
      A: "On resumption beyond a freshness threshold, programmatically drop `tool_result` messages so the agent must re-fetch live data when referenced.",
      B: "Tell the agent in the system prompt to always re-fetch when resuming.",
      C: "Truncate the session entirely and start fresh.",
      D: "Use a longer-context model so older data doesn't fall off.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Programmatic filtering on resumption is deterministic. Removes stale data; the agent is forced to re-fetch when needed.",
      distractors: {
        B: 'System-prompt instructions are probabilistic.',
        C: "Loses valid conversation history.",
        D: "Bigger windows just retain stale data longer.",
      },
    },
  },
  {
    id: "cai-q6",
    scenario: "conversational-ai-patterns",
    domain: "tool-design-mcp",
    taskRef: "2.2",
    playbookDomain: "customer-support",
    patterns: ["structured-error-iserror"],
    difficulty: 2,
    question:
      "Your booking flow's payment tool sometimes fails: card declined (business), gateway timeout (transient), invalid CVV (validation). The agent currently says 'Something went wrong' for all of them. What architectural fix improves user experience?",
    options: {
      A: "Return structured error metadata with `errorCategory` and `isRetryable` so the agent can communicate the specific failure mode (decline reason / try again / fix CVV).",
      B: "Catch all errors and tell the user to try again later.",
      C: "Use one generic error message but log everything server-side.",
      D: "Surface the raw exception stack to the user for debugging.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Different failures need different responses. Structured error metadata lets the agent communicate appropriately for each category.",
      distractors: {
        B: "'Try again' for declines or invalid CVV is wrong advice.",
        C: "User experience suffers; doesn't enable agent-side recovery.",
        D: "Security and UX disaster.",
      },
    },
  },
  {
    id: "cai-q7",
    scenario: "conversational-ai-patterns",
    domain: "context-reliability",
    taskRef: "5.2",
    playbookDomain: "customer-support",
    patterns: ["honor-immediate-escalation"],
    difficulty: 1,
    question:
      'A frustrated user types "Just give me a human." The agent\'s current flow asks "Can I try to help one more time?" before escalating. Users are exiting the chat. What\'s correct?',
    options: {
      A: "Honor explicit human-agent requests immediately; don't ask to retry.",
      B: "Ask once more — it often resolves without escalation.",
      C: "Run sentiment analysis to decide; only escalate on >0.9 frustration.",
      D: "Offer a discount as a retention tactic before escalating.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Explicit user requests for escalation must be honored. Friction here drives churn and trust loss.",
      distractors: {
        B: "Disrespects the user's stated preference.",
        C: "Adds infra without addressing the explicit request.",
        D: "Manipulative; not the kind of escalation behavior to ship.",
      },
    },
  },

  // ── Enterprise Knowledge Management ──────────────────────────────
  {
    id: "ekm-q1",
    scenario: "enterprise-knowledge-mgmt",
    domain: "agentic-architecture",
    taskRef: "1.2",
    playbookDomain: "multi-agent",
    patterns: ["coordinator-subagent-hub-spoke", "shared-vector-store"],
    challenge: "token-bloat",
    difficulty: 3,
    question:
      "Your enterprise knowledge agent queries 5 different sources (Confluence, Notion, Google Drive, Slack, Jira) per question. Daisy-chaining the conversation logs between source subagents has caused exponential token growth. How do you architect for scale?",
    options: {
      A: "Have each source subagent index its findings into a shared vector store; downstream synthesis uses semantic search to retrieve only relevant prior findings.",
      B: "Compress each subagent's output to a 100-token summary before handoff.",
      C: "Run all 5 sources sequentially with `/compact` between each.",
      D: "Increase the context window via a larger model.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Decoupling state (vector store) from invocation (subagents) eliminates the chain-of-logs cost. Synthesis pulls relevant context on demand.",
      distractors: {
        B: "Aggressive compression loses fidelity downstream.",
        C: "Sequential + compact still accumulates token cost linearly.",
        D: "Bigger window postpones, not solves.",
      },
    },
  },
  {
    id: "ekm-q2",
    scenario: "enterprise-knowledge-mgmt",
    domain: "context-reliability",
    taskRef: "5.6",
    playbookDomain: "multi-agent",
    patterns: ["claim-source-mapping"],
    difficulty: 3,
    question:
      "Users complain your knowledge agent gives answers without source links — they can't verify or follow up. The underlying subagents do return URLs. Where is attribution being lost?",
    options: {
      A: "In synthesis: subagents return URLs but synthesis compresses to prose that strips the claim→source link. Fix: enforce a structured intermediate format `{claim, source_url, excerpt}` through synthesis.",
      B: "In the user-facing UI; the URLs are present but not rendered.",
      C: "In the model itself; it's not capable of preserving citations across long contexts.",
      D: "Nowhere — citations are inherently unreliable.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Attribution loss is a pipeline-design issue, not a model capability issue. Structured intermediates preserve the claim-source link through synthesis.",
      distractors: {
        B: "Possible but unlikely if subagents have URLs — usually the data has been stripped by synthesis.",
        C: "Capability isn't the blocker if structure is preserved.",
        D: "Defeatist; the engineering fix is structured intermediates.",
      },
    },
  },
  {
    id: "ekm-q3",
    scenario: "enterprise-knowledge-mgmt",
    domain: "agentic-architecture",
    taskRef: "1.3",
    playbookDomain: "multi-agent",
    patterns: ["parallel-subagent-spawning"],
    challenge: "latency",
    difficulty: 2,
    question:
      "Your knowledge agent currently queries Confluence, Notion, GDrive, Slack, Jira sequentially. End-to-end latency is 8 seconds. The sources are independent. What's the leverage?",
    options: {
      A: "Spawn 5 parallel `Task` calls in a single coordinator response; aggregate results when all return. End-to-end time drops to roughly max(individual_latency).",
      B: "Pre-fetch all 5 sources every morning to a cache.",
      C: "Use a faster model for the coordinator.",
      D: "Cut to 3 sources by deprecating the lowest-value two.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Independent operations should run in parallel. Subagent parallelism via simultaneous Task calls is the canonical mechanism.",
      distractors: {
        B: "Caching can help fresh data but won't apply to long-tail queries.",
        C: "Coordinator latency is small relative to source query time.",
        D: "Trades coverage for speed when parallelism is the right answer.",
      },
    },
  },
  {
    id: "ekm-q4",
    scenario: "enterprise-knowledge-mgmt",
    domain: "tool-design-mcp",
    taskRef: "2.4",
    playbookDomain: "multi-agent",
    patterns: ["mcp-project-vs-user-scope"],
    difficulty: 2,
    question:
      "Your team's MCP server `internal-kb` connects to a private knowledge base. It needs auth tokens. How do you ship it across the team while keeping secrets out of git?",
    options: {
      A: "Commit `.mcp.json` to the project with `${INTERNAL_KB_TOKEN}` environment-variable expansion; team members set the env var locally.",
      B: "Include the token directly in `.mcp.json`; restrict git access.",
      C: "Have each developer maintain their own `~/.claude.json` config.",
      D: "Distribute the config via Slack DMs at onboarding.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Project-scoped MCP config with env-var expansion is the standard team distribution pattern: config travels via VCS, secrets stay local.",
      distractors: {
        B: "Bare tokens in git is a security issue waiting to happen.",
        C: "Loses team coherence; everyone reconfigures.",
        D: "Operational chaos; secrets in chat history.",
      },
    },
  },
  {
    id: "ekm-q5",
    scenario: "enterprise-knowledge-mgmt",
    domain: "context-reliability",
    taskRef: "5.6",
    playbookDomain: "multi-agent",
    patterns: ["format-conversion-layer"],
    challenge: "accuracy",
    difficulty: 3,
    question:
      "Your knowledge agent's synthesis mixes structured policy docs (with tables), engineering ADRs (markdown), and Slack threads (timestamped chat). Output quality is uneven — tables get flattened, ADRs lose structure. What architectural change helps?",
    options: {
      A: "Add a format conversion layer that standardizes outputs from each source to a common JSON: `{claim, source_type, evidence, source_link, confidence}`. Synthesis reasons uniformly and renders types appropriately downstream.",
      B: "Force all sources to output the same prose format.",
      C: "Use a stronger reasoning model.",
      D: "Have synthesis re-fetch source content as needed during composition.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Heterogeneous sources need a common intermediate representation. Format conversion preserves fidelity per type while enabling uniform downstream reasoning.",
      distractors: {
        B: "Forcing prose loses table precision and chat timestamps.",
        C: "Reasoning capability can't recover lost structural information.",
        D: "Re-fetching multiplies cost without addressing the structural mismatch.",
      },
    },
  },
  {
    id: "ekm-q6",
    scenario: "enterprise-knowledge-mgmt",
    domain: "tool-design-mcp",
    taskRef: "2.3",
    playbookDomain: "multi-agent",
    patterns: ["scoped-tool-access"],
    difficulty: 2,
    question:
      "Your synthesis subagent has access to all 5 source-query tools. It occasionally misuses them — running Slack queries when looking for policy docs. The synthesis agent's role is supposed to be combining findings, not querying sources directly. How do you constrain it?",
    options: {
      A: "Restrict the synthesis subagent's `allowedTools` to just synthesis-specific tools; source queries are the coordinator's responsibility. If synthesis genuinely needs to verify a claim, give it a scoped `verify_fact` tool only.",
      B: "Add 'don't run source queries' to the synthesis subagent's system prompt.",
      C: "Increase the synthesis agent's reasoning capacity.",
      D: "Give all subagents access to all tools for flexibility.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Scoped tool access enforces separation of concerns. The synthesis agent only sees synthesis-appropriate tools; misuse is structurally prevented.",
      distractors: {
        B: "Prompt-level constraints have non-zero failure rates.",
        C: "Reasoning capacity isn't the failure mode — wrong tools are.",
        D: "More tools = worse selection reliability.",
      },
    },
  },
  {
    id: "ekm-q7",
    scenario: "enterprise-knowledge-mgmt",
    domain: "agentic-architecture",
    taskRef: "1.3",
    playbookDomain: "multi-agent",
    patterns: ["explicit-context-passing"],
    goldenRule: "goal-oriented-delegation",
    difficulty: 2,
    question:
      "Your Confluence-search subagent receives detailed procedural instructions: 'Search exactly these 4 spaces, fetch up to 10 pages each, then filter by date.' On topics where the relevant content lives in a different space, the subagent returns nothing useful. What's the better delegation?",
    options: {
      A: "Give the subagent research goals + quality criteria (target topic, time range, coverage needs) and let it determine its own search strategy across whichever spaces match.",
      B: "Add fallback procedural steps for each possible alternative space.",
      C: "Have the subagent ask the coordinator for new instructions when results are empty.",
      D: "Pre-populate the subagent's context with a list of all spaces.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Goal-oriented delegation lets specialist subagents adapt to reality. Procedural micromanagement fails the moment reality diverges.",
      distractors: {
        B: "Exhaustive fallback enumeration is brittle and unmaintainable.",
        C: "Adds latency and the coordinator can't predict the right next move either.",
        D: "Procedurally still over-specified; doesn't fix the rigid strategy.",
      },
    },
  },

  // ── Developer Tooling Agent ──────────────────────────────────────
  {
    id: "dta-q1",
    scenario: "developer-tooling-agent",
    domain: "tool-design-mcp",
    taskRef: "2.5",
    playbookDomain: "developer-productivity",
    patterns: ["granular-mcp-tools"],
    difficulty: 2,
    question:
      "Your developer tooling agent's `refactor_code` tool is rarely used — engineers report the agent defaults to `Bash` with `sed` instead. The MCP tool is safer (AST-aware, type-checked). What change makes the agent prefer it?",
    options: {
      A: "Split `refactor_code` into granular tools (`rename_symbol`, `extract_function`, `inline_variable`) with detailed descriptions explaining their AST awareness and why they beat text substitution.",
      B: "Disable Bash entirely.",
      C: "Add 'PREFER refactor_code' to CLAUDE.md.",
      D: "Reorder the tool list so `refactor_code` appears first.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Granular, specific tools with detailed descriptions are how to influence selection — agents pick the tool whose purpose maps cleanly to the task.",
      distractors: {
        B: "Disabling breaks legitimate workflows.",
        C: "Vague hints lose to specific tool descriptions.",
        D: "Order isn't a strong selection signal.",
      },
    },
  },
  {
    id: "dta-q2",
    scenario: "developer-tooling-agent",
    domain: "agentic-architecture",
    taskRef: "1.7",
    playbookDomain: "developer-productivity",
    patterns: ["fork-session-ab"],
    difficulty: 2,
    question:
      "A dev wants to compare 'rewrite in TypeScript' vs 'add JSDoc types' for the same legacy JS module. Both need the same initial codebase analysis. What's the cleanest workflow?",
    options: {
      A: "Use `fork_session` after the shared analysis: two branches diverge into TS-rewrite vs JSDoc-add without contaminating each other.",
      B: "Run both explorations in the same session and tag turns with labels.",
      C: "Two separate `--resume` invocations starting from the same backup file.",
      D: "Run them sequentially with `/compact` between.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "fork_session creates independent branches from a shared baseline — purpose-built for A/B comparison from shared analysis.",
      distractors: {
        B: "Contaminates context.",
        C: "--resume doesn't fork; both resumes mutate the same session.",
        D: "/compact loses analysis details.",
      },
    },
  },
  {
    id: "dta-q3",
    scenario: "developer-tooling-agent",
    domain: "context-reliability",
    taskRef: "5.4",
    playbookDomain: "developer-productivity",
    patterns: ["scratchpad-md"],
    challenge: "token-bloat",
    difficulty: 3,
    question:
      "A 90-minute session exploring a microservice's auth flow. The agent's later answers about earlier discoveries are increasingly inconsistent — referring to 'typical OAuth patterns' instead of the specific implementation already identified. Fix?",
    options: {
      A: "Have the agent maintain `auth-flow-findings.md` as it works — record specific classes, methods, edge cases — and reference it for subsequent questions to counter context degradation.",
      B: "Restart the session every 30 minutes.",
      C: "Use a model with a larger context window.",
      D: "Run `/compact` aggressively.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Scratchpad files externalize specific findings the agent can re-read. Beats letting truths erode in conversation noise.",
      distractors: {
        B: "Loses momentum; engineer rebuilds context each restart.",
        C: "Bigger windows postpone but don't fix degradation.",
        D: "Lossy compression worsens specificity.",
      },
    },
  },
  {
    id: "dta-q4",
    scenario: "developer-tooling-agent",
    domain: "claude-code-workflows",
    taskRef: "3.4",
    playbookDomain: "developer-productivity",
    patterns: ["plan-mode-vs-direct"],
    difficulty: 2,
    question:
      "Engineer asks: 'Migrate this monorepo's logging library from `winston` to `pino` across 45 files.' Multi-file, configuration-dependent, multiple valid migration strategies. Mode?",
    options: {
      A: "Plan mode: investigate usage patterns first, design a migration plan, then execute.",
      B: "Direct execution: search-and-replace `winston` calls with `pino` equivalents.",
      C: "Plan mode for the first 5 files, then direct.",
      D: "Direct execution but in a `fork_session`.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Architectural decisions (which `pino` API to use, config differences, compat shims) need planning before bulk-execution. This is the canonical plan-mode case.",
      distractors: {
        B: "Direct execution will likely produce subtle bugs (config differences, missing features) discovered late.",
        C: "Mixed mode without clear boundary creates inconsistency.",
        D: "fork_session is for A/B, not for solo migrations.",
      },
    },
  },
  {
    id: "dta-q5",
    scenario: "developer-tooling-agent",
    domain: "claude-code-workflows",
    taskRef: "3.3",
    playbookDomain: "developer-productivity",
    patterns: ["claude-rules-glob-paths"],
    difficulty: 2,
    question:
      "Your dev-tooling agent needs to apply security-review conventions only when editing files matching `**/auth/*` or `**/security/*`. What's the right mechanism?",
    options: {
      A: "`.claude/rules/security.md` with YAML frontmatter `paths: ['**/auth/**', '**/security/**']` containing the security conventions.",
      B: "A `CLAUDE.md` in each auth/security directory.",
      C: "A skill manually invoked when entering security mode.",
      D: "A monolithic root CLAUDE.md with a 'security context' section the model decides when to apply.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Path-scoped rules load only when matching files are being edited — deterministic, glob-based, regardless of where the file lives.",
      distractors: {
        B: "Multi-directory pattern is unmaintainable.",
        C: "Skills require explicit invocation; goal is automatic.",
        D: "Monolithic + 'when to apply' is non-deterministic inference.",
      },
    },
  },
  {
    id: "dta-q6",
    scenario: "developer-tooling-agent",
    domain: "claude-code-workflows",
    taskRef: "3.2",
    playbookDomain: "developer-productivity",
    patterns: ["project-scoped-slash-command"],
    difficulty: 1,
    question:
      "You build a `/security-review` slash command that runs your team's standard security checklist. You want every engineer who clones the repo to have it. Where does it go?",
    options: {
      A: "`.claude/commands/security-review.md` in the project — committed to VCS so it ships with every clone.",
      B: "`~/.claude/commands/security-review.md` in each developer's home.",
      C: "A separate skills package each developer installs.",
      D: "Inlined into the system prompt of the project's Claude config.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Project-scoped commands in `.claude/commands/` ship via VCS — every engineer gets it on clone.",
      distractors: {
        B: "User-scoped means everyone reinstalls; not shared.",
        C: "Skill installation adds friction.",
        D: "Pollutes the system prompt and isn't a command.",
      },
    },
  },
  {
    id: "dta-q7",
    scenario: "developer-tooling-agent",
    domain: "tool-design-mcp",
    taskRef: "2.1",
    playbookDomain: "developer-productivity",
    patterns: ["tool-description-quality"],
    difficulty: 2,
    question:
      "Your custom MCP `search_codebase` and built-in `Grep` overlap in purpose. The agent picks one ~50/50 even though `search_codebase` understands semantic code structure (function definitions, class hierarchies) and `Grep` is pure text. Fix?",
    options: {
      A: "Rewrite `search_codebase`'s description to contrast it explicitly: 'Use for function/class/symbol lookup and structural queries. Prefer this over Grep for any code-aware search. Returns AST-aware results, not text matches.'",
      B: "Rename `search_codebase` to `BETTER_GREP`.",
      C: "Add 'don't use Grep' to CLAUDE.md.",
      D: "Replace `Grep` with a wrapper that calls `search_codebase`.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Selection is driven by descriptions. Contrasting the two ('prefer X for Y, otherwise Z') gives the model a clear basis to choose.",
      distractors: {
        B: "Names aren't strong selection signals on their own.",
        C: "Blanket prohibitions hurt unrelated workflows.",
        D: "Adds indirection and may slow down legitimate text searches.",
      },
    },
  },

  // ── Code Execution Agent ─────────────────────────────────────────
  {
    id: "cea-q1",
    scenario: "code-execution-agent",
    domain: "agentic-architecture",
    taskRef: "1.1",
    patterns: ["agentic-loop-stop-reason"],
    difficulty: 2,
    question:
      "You're building a code-generation-and-execute agent. After each tool call you need to decide whether to continue the loop. What's the correct termination signal?",
    options: {
      A: "Continue the loop when `stop_reason === 'tool_use'`. Terminate when `stop_reason === 'end_turn'`. Don't parse natural language in the assistant content.",
      B: "Parse the assistant's text for phrases like 'I'm done' to detect completion.",
      C: "Cap at a fixed iteration count and terminate regardless.",
      D: "Check whether the assistant text is empty.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "`stop_reason` is the structured, deterministic signal for loop control. 'tool_use' → execute and continue; 'end_turn' → done.",
      distractors: {
        B: "Parsing prose for completion is unreliable and brittle.",
        C: "Caps are a safety net, not the primary control.",
        D: "Empty content doesn't reliably indicate completion.",
      },
    },
  },
  {
    id: "cea-q2",
    scenario: "code-execution-agent",
    domain: "prompt-engineering",
    taskRef: "4.4",
    patterns: ["format-only-retry-fail-fast"],
    difficulty: 2,
    question:
      'Your agent generates code, runs it, and retries on failure. Most retries succeed (syntax errors fixed). But 5% of failures are "import missing-library-XYZ" — the library doesn\'t exist in the environment and never will. What\'s the right retry policy?',
    options: {
      A: "Classify failure type before retrying: syntax/structural → retry with error appended; missing-dependency / fundamental environment mismatch → fail fast and surface to the user.",
      B: "Always retry up to a fixed limit (e.g., 5).",
      C: "Retry indefinitely; environment will eventually be patched.",
      D: "Have the agent install missing libraries on the fly.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Retries help with format/structural issues. Environmental mismatches can't be fixed by retrying — fail fast and surface.",
      distractors: {
        B: "Wastes cost on unrecoverable cases.",
        C: "Wishful thinking; ties up resources.",
        D: "Security implications + may still fail; not a general solution.",
      },
    },
  },
  {
    id: "cea-q3",
    scenario: "code-execution-agent",
    domain: "tool-design-mcp",
    taskRef: "2.2",
    patterns: ["structured-error-iserror"],
    difficulty: 2,
    question:
      "Your `run_code(snippet, language)` tool can fail in distinct ways: timeout (transient), syntax error (validation), uncaught exception (business). How should the tool surface these?",
    options: {
      A: 'Return `{ isError: true, errorCategory: "transient"|"validation"|"business", isRetryable: ..., stderr: "..." }` so the agent picks the right recovery — retry transients, repair syntax, surface exceptions to user.',
      B: 'Always return `"Execution failed"`.',
      C: "Throw an exception; the framework will figure it out.",
      D: "Return the raw stdout/stderr concatenated.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Structured error metadata enables the agent to recover appropriately by category.",
      distractors: {
        B: "Generic strings lose the discrimination needed for recovery.",
        C: "Crashes the loop instead of communicating context.",
        D: "Raw output is hard to parse and conflates failure categories.",
      },
    },
  },
  {
    id: "cea-q4",
    scenario: "code-execution-agent",
    domain: "prompt-engineering",
    taskRef: "4.4",
    patterns: ["format-only-retry-fail-fast"],
    difficulty: 2,
    question:
      "Your test-driven iteration loop: run tests, share failures with the agent, agent fixes, repeat. Sometimes 3-4 iterations resolve the failures. Sometimes the failures persist indefinitely. What pattern lets the loop terminate productively?",
    options: {
      A: "Track which errors are progressing toward resolution (changing each retry) vs stuck (same error message across retries). If stuck, fail fast and surface a clear summary to the user.",
      B: "Fixed cap at 10 iterations regardless of progress.",
      C: "Switch models after iteration 3.",
      D: "Add 'try harder' to the retry prompt.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Productive iteration shows progress signal — errors evolving. Stuck-on-same-error is the signal to fail fast and bring a human in.",
      distractors: {
        B: "Fixed cap wastes cost on stuck loops; cuts off productive ones.",
        C: "Model switching adds complexity without diagnosing the loop state.",
        D: "Reminders to 'try harder' don't change agent behavior meaningfully.",
      },
    },
  },
  {
    id: "cea-q5",
    scenario: "code-execution-agent",
    domain: "agentic-architecture",
    taskRef: "1.5",
    patterns: ["pre-tool-use-intercept-hook"],
    challenge: "compliance",
    goldenRule: "app-layer-intercept",
    difficulty: 3,
    question:
      "Your agent's `run_code` tool can execute Python. Policy: never execute code containing `os.system`, `subprocess.run`, or file-write operations outside `/tmp`. The agent occasionally generates such code. What's the architectural guarantee?",
    options: {
      A: "Pre-tool-use intercept hook: parse the code before executing, reject if it contains forbidden constructs, route to a safer code-rewrite agent or surface the violation.",
      B: "Add the forbidden constructs as instructions in the system prompt.",
      C: "Run all code in a sandbox that prevents the operations.",
      D: "Use a model with strong safety training.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Pre-tool-use intercepts guarantee policy at the application layer, independent of model decisions. (Sandboxing in C is also defense-in-depth, but the intercept is the architectural pattern.)",
      distractors: {
        B: "Probabilistic; this is the documented failure mode.",
        C: "Sandboxing is necessary defense-in-depth but is downstream of the intercept; intercept is the first guard.",
        D: "Model safety isn't a substitute for policy enforcement.",
      },
    },
  },
  {
    id: "cea-q6",
    scenario: "code-execution-agent",
    domain: "context-reliability",
    taskRef: "5.3",
    patterns: ["structured-error-propagation"],
    difficulty: 2,
    question:
      "A subagent compiles code in a separate execution environment and reports back. Compilation times out. What error info should propagate to the coordinator?",
    options: {
      A: "Structured context: `{ failure_type: 'compile_timeout', file_size, partial_output, last_progress_line, alternative_approaches: ['try smaller chunks','use cached AST'] }`.",
      B: "Just 'compilation failed'.",
      C: "Suppress and return empty success.",
      D: "Terminate the entire pipeline.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Coordinator needs the failure type, partial outputs, and alternatives to make an intelligent recovery decision.",
      distractors: {
        B: "Generic strings give the coordinator nothing to act on.",
        C: "Suppression masks failure as success.",
        D: "Terminating wastes recoverable work.",
      },
    },
  },
  {
    id: "cea-q7",
    scenario: "code-execution-agent",
    domain: "agentic-architecture",
    taskRef: "1.4",
    patterns: ["programmatic-prerequisite-gate"],
    challenge: "compliance",
    goldenRule: "app-layer-intercept",
    difficulty: 3,
    question:
      "Your agent's flow: `generate_code` → `validate_syntax` → `run_code` → `report_result`. Sometimes the agent skips `validate_syntax` and goes straight to `run_code`, occasionally crashing the sandbox. How do you guarantee the order?",
    options: {
      A: "Programmatic prerequisite at the application layer: block `run_code` until `validate_syntax` has returned a success result for the same snippet.",
      B: "Tell the agent in the system prompt to always validate first.",
      C: "Detect the skip in post-processing and rerun with validation.",
      D: 'Set `tool_choice: "any"` to force tool usage.',
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Sequence requirements are architectural; programmatic prerequisites enforce them deterministically.",
      distractors: {
        B: "Prompt-based ordering has non-zero failure rate.",
        C: "Detect-and-rerun adds latency and recovery complexity.",
        D: '"any" forces some tool, not the right tool in the right order.',
      },
    },
  },
];

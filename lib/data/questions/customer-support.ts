import type { Question } from "@/types";

// Customer Support Resolution Agent — beyond the 3 official samples (Q1, Q2, Q3).
// Patterns covered: structured-error-iserror, ask-clarifying-identifier,
// structured-summary-handoff, tool-context-pruning, filter-stale-tool-results,
// narrative-summary-active-verbatim, post-tool-use-hook.

export const CUSTOMER_SUPPORT_QUESTIONS: Question[] = [
  {
    id: "cs-q4",
    scenario: "customer-support-resolution",
    domain: "tool-design-mcp",
    taskRef: "2.2",
    playbookDomain: "customer-support",
    patterns: ["structured-error-iserror"],
    difficulty: 2,
    question:
      "Your `lookup_order` MCP tool occasionally times out when the upstream order service is degraded. Currently the tool throws an unhandled exception that crashes the agent loop. What's the most appropriate way to surface this failure to the model?",
    options: {
      A: 'Return the tool result with `isError: true`, `errorCategory: "transient"`, `isRetryable: true`, and a human-readable description so the agent can decide whether to retry or apologize.',
      B: 'Return an empty array `{ orders: [] }` so the agent treats the call as successful but with no matches.',
      C: 'Return the string `"Operation failed, please contact support"` so the agent can relay it directly to the user.',
      D: "Add automatic 3-retry exponential backoff inside the tool and only return after retries are exhausted, propagating the original exception.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Structured errors with `isError`, an `errorCategory` (transient / validation / business / permission), and `isRetryable` give the agent the metadata needed to make an informed recovery decision — retry transients, surface business errors to the user, escalate permissions.",
      distractors: {
        B: "Empty success hides the failure and risks the agent telling the customer 'no orders found' when the truth is the lookup failed.",
        C: "Generic strings give the agent no structure to reason about — it can't tell transient from permanent.",
        D: "In-tool retry is fine, but masking the final outcome as an unstructured exception still crashes the loop.",
      },
    },
  },
  {
    id: "cs-q5",
    scenario: "customer-support-resolution",
    domain: "context-reliability",
    taskRef: "5.2",
    playbookDomain: "customer-support",
    patterns: ["ask-clarifying-identifier"],
    difficulty: 2,
    question:
      "Your agent calls `get_customer` with a customer name and `lookup_order` returns three different matches with the same name. Currently the agent picks the most recent account heuristically — leading to wrong-account refunds in 4% of cases. What's the most appropriate fix?",
    options: {
      A: "Instruct the agent (with few-shot examples) to ask the customer for an additional identifier (last 4 of card, DOB, email) when `get_customer` returns multiple matches.",
      B: "Have the agent pick the account whose name string matches the user input most closely by Levenshtein distance.",
      C: "Always pick the most recently active account — recency is a reliable signal in practice.",
      D: "Switch to fuzzy matching with a configurable threshold so only high-confidence single matches resolve.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Ambiguous customer identity is exactly the kind of low-cost-to-ask, high-cost-to-guess situation where escalation to a clarifying question beats heuristic selection. A few-shot example showing the agent asking for last-4 of card teaches the pattern.",
      distractors: {
        B: "Heuristic name matching solves nothing — the three matches likely have identical names.",
        C: "Most-recent activity has nothing to do with caller identity. This is the failing heuristic already in production.",
        D: "Threshold tuning still picks one wrong account when multiple legitimate accounts exist; it just changes when.",
      },
    },
  },
  {
    id: "cs-q6",
    scenario: "customer-support-resolution",
    domain: "agentic-architecture",
    taskRef: "1.4",
    playbookDomain: "customer-support",
    patterns: ["structured-summary-handoff"],
    difficulty: 2,
    question:
      "When the agent decides to escalate to a human agent, it currently passes the raw 30-turn conversation transcript. Human agents complain they spend 2-3 minutes reading the history before they can help. What handoff format minimizes context-switching cost?",
    options: {
      A: "Pass a structured summary: { customer_id, root_cause, amount, recommended_action } — let the human read the full transcript on demand if needed.",
      B: "Pass the transcript but with the agent's reasoning steps highlighted in bold.",
      C: "Pass only the last 5 turns of the conversation since the most recent context is usually sufficient.",
      D: "Pass the transcript and have the agent generate a one-paragraph English summary at the top.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "A structured summary surfaces decision-ready fields (who, why, how much, what to do) in a glanceable format. Humans rarely need the transcript at the moment of escalation — they need the decision context.",
      distractors: {
        B: "Highlighting reasoning still requires the human to read everything.",
        C: "Last-5-turns truncation can miss the customer's original ask if the conversation drifted.",
        D: "Prose summaries vary in quality and lack the parseable fields a queueing tool can route on.",
      },
    },
  },
  {
    id: "cs-q7",
    scenario: "customer-support-resolution",
    domain: "context-reliability",
    taskRef: "5.1",
    playbookDomain: "customer-support",
    patterns: ["tool-context-pruning"],
    challenge: "token-bloat",
    difficulty: 2,
    question:
      "Each call to `lookup_order` returns 40+ fields (shipping, payment, tracking history, fulfillment). Across an average support session the agent calls it 3-4 times, consuming ~12K tokens for context the conversation rarely uses. The agent only needs items, purchase_date, return_window, and status to handle returns. What's the most effective optimization?",
    options: {
      A: "Project the tool response application-side to only { items, purchase_date, return_window, status } before it enters the conversation context.",
      B: "Instruct the agent in the system prompt to ignore irrelevant fields when reading order data.",
      C: "Move to a smaller model so the context window matters less.",
      D: "Truncate older messages aggressively once the context exceeds 80% capacity.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Application-side context pruning is deterministic: the model never sees fields you didn't include. Keeps token usage flat regardless of conversation length.",
      distractors: {
        B: "Asking the model to 'ignore' fields wastes tokens reading them and is unreliable.",
        C: "A smaller model handles less, not less context. Doesn't address the bloat.",
        D: "Truncating old turns loses conversational context (which the user did need), while tool bloat keeps accumulating.",
      },
    },
  },
  {
    id: "cs-q8",
    scenario: "customer-support-resolution",
    domain: "context-reliability",
    taskRef: "5.1",
    playbookDomain: "customer-support",
    patterns: ["filter-stale-tool-results"],
    difficulty: 3,
    question:
      'When a customer returns 4 hours later in the same session, your agent confidently states "Your refund is pending, expected resolution: 24 hours" — but that was a stale tool_result from earlier. The refund has actually been processed since. How should resumption be designed?',
    options: {
      A: "Resume with the full conversation history but programmatically filter out previous `tool_result` messages, forcing the agent to re-fetch data on resumption.",
      B: "Have the agent always start each turn by asking the customer to confirm their issue.",
      C: "Add a system prompt instruction: 'When the conversation has been idle for more than 30 minutes, re-fetch all data before responding.'",
      D: "Truncate the conversation history to the last 5 turns on resumption.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Stale `tool_result` payloads are the root cause — the model treats cached strings as fresh truth. Programmatically dropping them forces the agent to call the tool again, getting the current state.",
      distractors: {
        B: "Shifts the work to the customer and doesn't prevent the agent from quoting stale data thereafter.",
        C: "Prompt-based 're-fetch' instructions have non-zero failure rate; the agent may decide a re-fetch isn't necessary.",
        D: "Drops conversational context the customer relied on; doesn't specifically target stale tool data.",
      },
    },
  },
  {
    id: "cs-q9",
    scenario: "customer-support-resolution",
    domain: "context-reliability",
    taskRef: "5.1",
    playbookDomain: "customer-support",
    patterns: ["narrative-summary-active-verbatim"],
    challenge: "token-bloat",
    goldenRule: "long-session-compression",
    difficulty: 3,
    question:
      "A single support session has covered a resolved refund (turns 1-12), a resolved subscription change (turns 13-28), and now a payment-method update (turns 29-48) — and is hitting context limits. What's the right compression strategy?",
    options: {
      A: "Replace the resolved refund and subscription turns with a narrative summary, keep the payment-method turns verbatim because they're the active issue.",
      B: "Summarize the entire session into one paragraph and continue.",
      C: "Drop turns 1-28 entirely — they're closed.",
      D: "Apply progressive summarization, condensing every 10 turns into 2-3 lines.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Compress what's done into a narrative; keep the active, unresolved issue verbatim. Preserves the precise wording the model needs for the current task while freeing space.",
      distractors: {
        B: "Summarizing the active issue loses the exact wording (amounts, dates, expectations) the model needs to resolve it correctly.",
        C: "The resolved context can still matter (e.g., the customer references 'the refund I just got').",
        D: "Mechanical compression smears important details — customer-stated numbers get rounded, expectations vague.",
      },
    },
  },
  {
    id: "cs-q10",
    scenario: "customer-support-resolution",
    domain: "agentic-architecture",
    taskRef: "1.5",
    playbookDomain: "customer-support",
    patterns: ["post-tool-use-hook"],
    difficulty: 2,
    question:
      "Three of your MCP tools return timestamps in different formats: `get_customer` returns Unix epoch, `lookup_order` returns ISO 8601, and `get_subscription` returns 'YYYY-MM-DD HH:MM TZ'. The agent occasionally misreads dates when comparing them. Where should normalization happen?",
    options: {
      A: "Implement a `PostToolUse` hook that normalizes all timestamps to ISO 8601 before the model sees them.",
      B: "Tell the agent in the system prompt to be careful comparing dates from different tools.",
      C: "Have the agent normalize timestamps in-context by reasoning through formats before each comparison.",
      D: "Add timestamp format documentation to each tool's description so the agent knows what to expect.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Deterministic format normalization belongs at the application layer (PostToolUse hook). The agent never sees variant formats, so the bug class disappears.",
      distractors: {
        B: "Probabilistic; the agent will still occasionally compare apples to oranges.",
        C: "Wastes tokens and reasoning on a problem better solved deterministically.",
        D: "Better documentation doesn't fix variant inputs the agent has to parse on every call.",
      },
    },
  },
];

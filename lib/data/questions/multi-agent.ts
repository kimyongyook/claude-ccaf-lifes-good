import type { Question } from "@/types";

// Multi-Agent Research System — beyond official Q7/Q8/Q9.

export const MULTI_AGENT_QUESTIONS: Question[] = [
  {
    id: "ma-q1",
    scenario: "multi-agent-research",
    domain: "agentic-architecture",
    taskRef: "1.3",
    playbookDomain: "multi-agent",
    patterns: ["explicit-context-passing"],
    difficulty: 2,
    question:
      "Your coordinator delegates to a synthesis subagent, expecting it to combine findings from the web search and document analysis agents. The synthesis agent produces a report citing 'no sources' even though the upstream agents returned dozens. What's the root cause?",
    options: {
      A: "Subagents do not inherit parent context — the coordinator must explicitly pass prior findings (web search results + document analyses) into the synthesis subagent's prompt.",
      B: "The synthesis agent's `allowedTools` is missing the web search tool.",
      C: "The synthesis model is too small to handle the volume of inputs.",
      D: "The web search agent returned results in a format synthesis can't parse, so it silently skipped them.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Subagents operate with isolated context. They see only what's in their prompt. The coordinator must include prior agents' outputs explicitly when invoking the synthesis agent.",
      distractors: {
        B: "The synthesis agent shouldn't be doing web searches; that violates separation of concerns.",
        C: "Volume isn't the failure mode here — absent inputs are.",
        D: "Speculative — fix the explicit-passing first, then check parsing.",
      },
    },
  },
  {
    id: "ma-q2",
    scenario: "multi-agent-research",
    domain: "agentic-architecture",
    taskRef: "1.3",
    playbookDomain: "multi-agent",
    patterns: ["parallel-subagent-spawning"],
    challenge: "latency",
    difficulty: 2,
    question:
      'Your coordinator processes 12 legal precedents serially via 12 separate subagent invocations, taking ~3 minutes. The precedents are independent: each only needs the original case ID. How do you reduce latency without losing fidelity?',
    options: {
      A: "Emit 12 `Task` tool calls in a single coordinator response to spawn parallel subagents; aggregate their results when all return.",
      B: "Switch to a smaller model for faster per-subagent response.",
      C: "Combine all 12 precedents into a single subagent call.",
      D: "Pre-cache the precedents in the synthesis agent.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Emitting multiple Task tool calls in one assistant turn spawns truly parallel subagents. 12 in parallel takes roughly as long as 1, modulo aggregation.",
      distractors: {
        B: "Smaller models can reduce per-call latency but the dominant cost here is serial coordination, not model size.",
        C: "Single-agent batching loses the parallelism advantage and risks context dilution within one call.",
        D: "Pre-caching synthesis input doesn't address the serial precedent processing.",
      },
    },
  },
  {
    id: "ma-q3",
    scenario: "multi-agent-research",
    domain: "tool-design-mcp",
    taskRef: "2.3",
    playbookDomain: "multi-agent",
    patterns: ["tool-choice-forced"],
    challenge: "compliance",
    goldenRule: "tool-choice-enforcement",
    difficulty: 2,
    question:
      "Your research pipeline requires `extract_metadata` to run before any enrichment tools (`lookup_citations`, `fetch_author_bio`). The agent occasionally skips metadata extraction and calls enrichment tools first, producing partial-context results. How do you guarantee correct ordering?",
    options: {
      A: 'Set `tool_choice: {"type": "tool", "name": "extract_metadata"}` for the first API call; subsequent turns can use `auto` for enrichment.',
      B: 'Write "ALWAYS CALL extract_metadata FIRST" in caps in the system prompt.',
      C: "Disable enrichment tools at API call time and only enable them after a metadata response is detected.",
      D: 'Set `tool_choice: "any"` so the agent must call some tool, then hope it picks the right one.',
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Forced tool selection via `tool_choice: {type: tool, name: ...}` is the API-level guarantee for execution order. Prompts have non-zero failure rates; API constraints do not.",
      distractors: {
        B: "Emphatic prompts still fail occasionally. This is the documented failure mode.",
        C: "Disabling/enabling tools dynamically adds complexity and timing fragility.",
        D: '"any" guarantees a tool is called but not which — the original problem.',
      },
    },
  },
  {
    id: "ma-q4",
    scenario: "multi-agent-research",
    domain: "context-reliability",
    taskRef: "5.6",
    playbookDomain: "multi-agent",
    patterns: ["claim-source-mapping"],
    difficulty: 3,
    question:
      "Your synthesis subagent produces a report that loses source attribution — claims appear without citations even though upstream agents returned URL-rich findings. What's the structural fix?",
    options: {
      A: "Require subagents to output structured claim-source mappings (`{claim, evidence, source_url, page}`), and instruct the synthesis subagent to preserve these mappings when combining.",
      B: "Add a step where the synthesis agent re-queries the web search agent for each claim it makes.",
      C: "Tell the synthesis agent in its system prompt to 'always cite sources.'",
      D: "Switch to a model with stronger long-context attribution.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Citations vanish when intermediate prose representations strip the claim-source link. Structured mappings preserved through synthesis are the engineering fix.",
      distractors: {
        B: "Re-querying multiplies cost and latency; sources were already present upstream.",
        C: "Prompts to 'cite sources' have limited effect when the data structure threw the link away.",
        D: "Model size doesn't reconstruct attribution that was discarded by the pipeline.",
      },
    },
  },
  {
    id: "ma-q5",
    scenario: "multi-agent-research",
    domain: "context-reliability",
    taskRef: "5.6",
    playbookDomain: "multi-agent",
    patterns: ["format-conversion-layer"],
    challenge: "accuracy",
    difficulty: 3,
    question:
      "Your pipeline has three specialist subagents: financial (returns structured JSON tables), news (returns prose summaries), and patent (returns structured lists). The synthesis agent receives all three in raw form and produces inconsistent output — tables lose clarity, news loses narrative flow. What architectural change helps?",
    options: {
      A: "Add a format conversion layer between subagents and synthesis that standardizes outputs to a common JSON: `{claim, evidence, source, confidence}`.",
      B: "Require all subagents to output the same format (e.g., all prose).",
      C: "Give the synthesis agent more reasoning tokens.",
      D: "Run synthesis three times — once per subagent — and concatenate.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "A format conversion layer (an intermediate representation) standardizes heterogeneous outputs into a common structured form. Synthesis can then reason uniformly and render different content types appropriately downstream.",
      distractors: {
        B: "Forcing one format loses fidelity (financial tables forced into prose lose precision).",
        C: "Reasoning capacity doesn't fix incompatible upstream formats.",
        D: "Three syntheses concatenated isn't a synthesis — it skips the actual cross-source reasoning.",
      },
    },
  },
  {
    id: "ma-q6",
    scenario: "multi-agent-research",
    domain: "agentic-architecture",
    taskRef: "1.2",
    playbookDomain: "multi-agent",
    patterns: ["coordinator-subagent-hub-spoke", "shared-vector-store"],
    challenge: "token-bloat",
    difficulty: 3,
    question:
      "Your subagents currently pass full conversation logs to each other via the coordinator. After 4 hops, token usage has 10×'d. Each subagent only needs a small subset of prior findings. What architecture scales?",
    options: {
      A: "Have subagents index their outputs into a shared vector store; downstream subagents semantic-search for only the relevant prior findings.",
      B: "Cap each handoff at the most recent 2,000 tokens.",
      C: "Use a different model with a larger context window.",
      D: "Switch to a sequential pipeline so only the immediate predecessor's output is passed.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Decoupling state (shared vector store) from invocation (coordinator-dispatched agents) prevents exponential token growth and survives pipeline crashes — agents query for what they need.",
      distractors: {
        B: "Token caps drop content essential to downstream agents.",
        C: "Larger windows postpone, not solve, exponential growth.",
        D: "Sequential pipelines lose parallelism without addressing the underlying chain-of-logs cost.",
      },
    },
  },
  {
    id: "ma-q7",
    scenario: "multi-agent-research",
    domain: "agentic-architecture",
    taskRef: "1.3",
    playbookDomain: "multi-agent",
    patterns: ["explicit-context-passing"],
    goldenRule: "goal-oriented-delegation",
    difficulty: 2,
    question:
      "Your coordinator gives the web search subagent rigid procedural steps: 'Step 1: Search for X. Step 2: Read Y. Step 3: Extract Z.' On emerging topics where Y doesn't exist, the subagent fails or returns nothing useful. What's the better delegation pattern?",
    options: {
      A: "Specify research goals and quality criteria (target topics, recency requirements, source diversity) and let the subagent determine its own search strategy.",
      B: "Add fallback steps for every failure case Y might encounter.",
      C: "Have the subagent ask the coordinator for new instructions when a step fails.",
      D: "Run multiple subagents in parallel, each with a different procedural sequence.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Goal-oriented delegation lets specialist subagents adapt. Procedural micromanagement fails the moment reality diverges from the script.",
      distractors: {
        B: "Exhaustive fallback enumeration is brittle and impossible for open-ended topics.",
        C: "Round-trips add latency and the coordinator usually can't predict the right next step either.",
        D: "Running variants of a wrong approach in parallel doesn't fix the approach.",
      },
    },
  },
];

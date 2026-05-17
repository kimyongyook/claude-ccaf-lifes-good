import type { Question } from "@/types";

// The 12 official sample questions from the CCA-F Exam Guide (Feb 2025, v0.1).
// Every option, correct answer, and rationale is taken directly from the guide.

export const OFFICIAL_SAMPLE_QUESTIONS: Question[] = [
  {
    id: "official-q1",
    scenario: "customer-support-resolution",
    domain: "agentic-architecture",
    taskRef: "1.4",
    playbookDomain: "customer-support",
    patterns: ["programmatic-prerequisite-gate", "pre-tool-use-intercept-hook"],
    challenge: "compliance",
    goldenRule: "app-layer-intercept",
    difficulty: 2,
    question:
      "Production data shows that in 12% of cases, your agent skips `get_customer` entirely and calls `lookup_order` using only the customer's stated name, occasionally leading to misidentified accounts and incorrect refunds. What change would most effectively address this reliability issue?",
    options: {
      A: "Add a programmatic prerequisite that blocks `lookup_order` and `process_refund` calls until `get_customer` has returned a verified customer ID.",
      B: "Enhance the system prompt to state that customer verification via `get_customer` is mandatory before any order operations.",
      C: "Add few-shot examples showing the agent always calling `get_customer` first, even when customers volunteer order details.",
      D: "Implement a routing classifier that analyzes each request and enables only the subset of tools appropriate for that request type.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "When a specific tool sequence is required for critical business logic (like verifying customer identity before processing refunds), programmatic enforcement provides deterministic guarantees that prompt-based approaches cannot.",
      distractors: {
        B: "Relies on probabilistic LLM compliance — insufficient when errors have financial consequences.",
        C: "Relies on probabilistic LLM compliance — insufficient when errors have financial consequences.",
        D: "Addresses tool availability rather than tool ordering, which is not the actual problem.",
      },
    },
    sourceRef: "Official Sample Q1",
  },
  {
    id: "official-q2",
    scenario: "customer-support-resolution",
    domain: "tool-design-mcp",
    taskRef: "2.1",
    playbookDomain: "customer-support",
    patterns: ["tool-description-quality"],
    challenge: "accuracy",
    difficulty: 2,
    question:
      'Production logs show the agent frequently calls `get_customer` when users ask about orders (e.g., "check my order #12345"), instead of calling `lookup_order`. Both tools have minimal descriptions ("Retrieves customer information" / "Retrieves order details") and accept similar identifier formats. What\'s the most effective first step to improve tool selection reliability?',
    options: {
      A: "Add few-shot examples to the system prompt demonstrating correct tool selection patterns, with 5-8 examples showing order-related queries routing to `lookup_order`.",
      B: "Expand each tool's description to include input formats it handles, example queries, edge cases, and boundaries explaining when to use it versus similar tools.",
      C: "Implement a routing layer that parses user input before each turn and pre-selects the appropriate tool based on detected keywords and identifier patterns.",
      D: "Consolidate both tools into a single `lookup_entity` tool that accepts any identifier and internally determines which backend to query.",
    },
    correctAnswer: "B",
    explanation: {
      correct:
        "Tool descriptions are the primary mechanism LLMs use for tool selection. When descriptions are minimal, models lack context to differentiate between similar tools. This is a low-effort, high-leverage fix that addresses the root cause directly.",
      distractors: {
        A: "Few-shot examples add token overhead without fixing the underlying issue.",
        C: "A routing layer is over-engineered and bypasses the LLM's natural language understanding.",
        D: "Consolidating tools is a valid architectural choice but requires more effort than a 'first step' warrants when the immediate problem is inadequate descriptions.",
      },
    },
    sourceRef: "Official Sample Q2",
  },
  {
    id: "official-q3",
    scenario: "customer-support-resolution",
    domain: "context-reliability",
    taskRef: "5.2",
    playbookDomain: "customer-support",
    patterns: ["few-shot-ambiguous-cases", "honor-immediate-escalation"],
    difficulty: 2,
    question:
      "Your agent achieves 55% first-contact resolution, well below the 80% target. Logs show it escalates straightforward cases (standard damage replacements with photo evidence) while attempting to autonomously handle complex situations requiring policy exceptions. What's the most effective way to improve escalation calibration?",
    options: {
      A: "Add explicit escalation criteria to your system prompt with few-shot examples demonstrating when to escalate versus resolve autonomously.",
      B: "Have the agent self-report a confidence score (1-10) before each response and automatically route requests to humans when confidence falls below a threshold.",
      C: "Deploy a separate classifier model trained on historical tickets to predict which requests need escalation before the main agent begins processing.",
      D: "Implement sentiment analysis to detect customer frustration levels and automatically escalate when negative sentiment exceeds a threshold.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Adding explicit escalation criteria with few-shot examples directly addresses the root cause: unclear decision boundaries. This is the proportionate first response before adding infrastructure.",
      distractors: {
        B: "LLM self-reported confidence is poorly calibrated — the agent is already incorrectly confident on hard cases.",
        C: "Over-engineered, requiring labeled data and ML infrastructure when prompt optimization hasn't been tried.",
        D: "Solves a different problem entirely; sentiment doesn't correlate with case complexity, which is the actual issue.",
      },
    },
    sourceRef: "Official Sample Q3",
  },
  {
    id: "official-q4",
    scenario: "code-gen-claude-code",
    domain: "claude-code-workflows",
    taskRef: "3.2",
    playbookDomain: "developer-productivity",
    patterns: ["project-scoped-slash-command"],
    difficulty: 1,
    question:
      "You want to create a custom `/review` slash command that runs your team's standard code review checklist. This command should be available to every developer when they clone or pull the repository. Where should you create this command file?",
    options: {
      A: "In the `.claude/commands/` directory in the project repository.",
      B: "In `~/.claude/commands/` in each developer's home directory.",
      C: "In the `CLAUDE.md` file at the project root.",
      D: "In a `.claude/config.json` file with a `commands` array.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Project-scoped custom slash commands belong in `.claude/commands/` within the repository. These commands are version-controlled and automatically available to all developers when they clone or pull the repo.",
      distractors: {
        B: "`~/.claude/commands/` is for personal commands that aren't shared via version control.",
        C: "`CLAUDE.md` is for project instructions and context, not command definitions.",
        D: "Describes a configuration mechanism that doesn't exist in Claude Code.",
      },
    },
    sourceRef: "Official Sample Q4",
  },
  {
    id: "official-q5",
    scenario: "code-gen-claude-code",
    domain: "claude-code-workflows",
    taskRef: "3.4",
    playbookDomain: "developer-productivity",
    patterns: ["plan-mode-vs-direct"],
    difficulty: 1,
    question:
      "You've been assigned to restructure the team's monolithic application into microservices. This will involve changes across dozens of files and requires decisions about service boundaries and module dependencies. Which approach should you take?",
    options: {
      A: "Enter plan mode to explore the codebase, understand dependencies, and design an implementation approach before making changes.",
      B: "Start with direct execution and make changes incrementally, letting the implementation reveal the natural service boundaries.",
      C: "Use direct execution with comprehensive upfront instructions detailing exactly how each service should be structured.",
      D: "Begin in direct execution mode and only switch to plan mode if you encounter unexpected complexity during implementation.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Plan mode is designed for complex tasks involving large-scale changes, multiple valid approaches, and architectural decisions — exactly what monolith-to-microservices restructuring requires. It enables safe codebase exploration and design before committing to changes.",
      distractors: {
        B: "Risks costly rework when dependencies are discovered late.",
        C: "Assumes you already know the right structure without exploring the code.",
        D: "Ignores that the complexity is already stated in the requirements, not something that might emerge later.",
      },
    },
    sourceRef: "Official Sample Q5",
  },
  {
    id: "official-q6",
    scenario: "code-gen-claude-code",
    domain: "claude-code-workflows",
    taskRef: "3.3",
    playbookDomain: "developer-productivity",
    patterns: ["claude-rules-glob-paths"],
    difficulty: 2,
    question:
      "Your codebase has distinct areas with different coding conventions: React components use functional style with hooks, API handlers use async/await with specific error handling, and database models follow a repository pattern. Test files are spread throughout the codebase alongside the code they test (e.g., `Button.test.tsx` next to `Button.tsx`), and you want all tests to follow the same conventions regardless of location. What's the most maintainable way to ensure Claude automatically applies the correct conventions when generating code?",
    options: {
      A: "Create rule files in `.claude/rules/` with YAML frontmatter specifying glob patterns to conditionally apply conventions based on file paths.",
      B: "Consolidate all conventions in the root `CLAUDE.md` file under headers for each area, relying on Claude to infer which section applies.",
      C: "Create skills in `.claude/skills/` for each code type that include the relevant conventions in their `SKILL.md` files.",
      D: "Place a separate `CLAUDE.md` file in each subdirectory containing that area's specific conventions.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "`.claude/rules/` with glob patterns (e.g., `**/*.test.tsx`) allows conventions to be automatically applied based on file paths regardless of directory location — essential for test files spread throughout the codebase.",
      distractors: {
        B: "Relies on inference rather than explicit matching, making it unreliable.",
        C: "Requires manual skill invocation or relies on Claude choosing to load them, contradicting the need for deterministic automatic application based on file paths.",
        D: "Can't easily handle files spread across many directories since `CLAUDE.md` files are directory-bound.",
      },
    },
    sourceRef: "Official Sample Q6",
  },
  {
    id: "official-q7",
    scenario: "multi-agent-research",
    domain: "agentic-architecture",
    taskRef: "1.2",
    playbookDomain: "multi-agent",
    patterns: ["coordinator-subagent-hub-spoke"],
    difficulty: 3,
    question:
      'After running the system on the topic "impact of AI on creative industries," you observe that each subagent completes successfully: the web search agent finds relevant articles, the document analysis agent summarizes papers correctly, and the synthesis agent produces coherent output. However, the final reports cover only visual arts, completely missing music, writing, and film production. When you examine the coordinator\'s logs, you see it decomposed the topic into three subtasks: "AI in digital art creation," "AI in graphic design," and "AI in photography." What is the most likely root cause?',
    options: {
      A: "The synthesis agent lacks instructions for identifying coverage gaps in the findings it receives from other agents.",
      B: "The coordinator agent's task decomposition is too narrow, resulting in subagent assignments that don't cover all relevant domains of the topic.",
      C: "The web search agent's queries are not comprehensive enough and need to be expanded to cover more creative industry sectors.",
      D: "The document analysis agent is filtering out sources related to non-visual creative industries due to overly restrictive relevance criteria.",
    },
    correctAnswer: "B",
    explanation: {
      correct:
        'The coordinator\'s logs reveal the root cause directly: it decomposed "creative industries" into only visual arts subtasks (digital art, graphic design, photography), completely omitting music, writing, and film. The subagents executed their assigned tasks correctly — the problem is what they were assigned.',
      distractors: {
        A: "Incorrectly blames downstream agents that are working correctly within their assigned scope.",
        C: "Incorrectly blames downstream agents that are working correctly within their assigned scope.",
        D: "Incorrectly blames downstream agents that are working correctly within their assigned scope.",
      },
    },
    sourceRef: "Official Sample Q7",
  },
  {
    id: "official-q8",
    scenario: "multi-agent-research",
    domain: "context-reliability",
    taskRef: "5.3",
    playbookDomain: "multi-agent",
    patterns: ["structured-error-propagation", "structured-error-iserror"],
    difficulty: 2,
    question:
      "The web search subagent times out while researching a complex topic. You need to design how this failure information flows back to the coordinator agent. Which error propagation approach best enables intelligent recovery?",
    options: {
      A: "Return structured error context to the coordinator including the failure type, the attempted query, any partial results, and potential alternative approaches.",
      B: 'Implement automatic retry logic with exponential backoff within the subagent, returning a generic "search unavailable" status only after all retries are exhausted.',
      C: "Catch the timeout within the subagent and return an empty result set marked as successful.",
      D: "Propagate the timeout exception directly to a top-level handler that terminates the entire research workflow.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Structured error context gives the coordinator the information it needs to make intelligent recovery decisions — whether to retry with a modified query, try an alternative approach, or proceed with partial results.",
      distractors: {
        B: "Generic status hides valuable context from the coordinator, preventing informed decisions.",
        C: "Suppresses the error by marking failure as success, which prevents any recovery and risks incomplete research outputs.",
        D: "Terminates the entire workflow unnecessarily when recovery strategies could succeed.",
      },
    },
    sourceRef: "Official Sample Q8",
  },
  {
    id: "official-q9",
    scenario: "multi-agent-research",
    domain: "tool-design-mcp",
    taskRef: "2.3",
    playbookDomain: "multi-agent",
    patterns: ["scoped-tool-access"],
    difficulty: 3,
    question:
      "During testing, you observe that the synthesis agent frequently needs to verify specific claims while combining findings. Currently, when verification is needed, the synthesis agent returns control to the coordinator, which invokes the web search agent, then re-invokes synthesis with results. This adds 2-3 round trips per task and increases latency by 40%. Your evaluation shows that 85% of these verifications are simple fact-checks (dates, names, statistics) while 15% require deeper investigation. What's the most effective approach to reduce overhead while maintaining system reliability?",
    options: {
      A: "Give the synthesis agent a scoped `verify_fact` tool for simple lookups, while complex verifications continue delegating to the web search agent through the coordinator.",
      B: "Have the synthesis agent accumulate all verification needs and return them as a batch to the coordinator at the end of its pass, which then sends them all to the web search agent at once.",
      C: "Give the synthesis agent access to all web search tools so it can handle any verification need directly without round-trips through the coordinator.",
      D: "Have the web search agent proactively cache extra context around each source during initial research, anticipating what the synthesis agent might need to verify.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Applies the principle of least privilege by giving the synthesis agent only what it needs for the 85% common case (simple fact verification) while preserving the existing coordination pattern for complex cases.",
      distractors: {
        B: "Batching creates blocking dependencies since synthesis steps may depend on earlier verified facts.",
        C: "Over-provisions the synthesis agent, violating separation of concerns.",
        D: "Relies on speculative caching that cannot reliably predict what the synthesis agent will need to verify.",
      },
    },
    sourceRef: "Official Sample Q9",
  },
  {
    id: "official-q10",
    scenario: "claude-code-ci",
    domain: "claude-code-workflows",
    taskRef: "3.6",
    playbookDomain: "developer-productivity",
    patterns: ["ci-print-flag"],
    difficulty: 1,
    question:
      'Your pipeline script runs `claude "Analyze this pull request for security issues"` but the job hangs indefinitely. Logs indicate Claude Code is waiting for interactive input. What\'s the correct approach to run Claude Code in an automated pipeline?',
    options: {
      A: 'Add the `-p` flag: `claude -p "Analyze this pull request for security issues"`',
      B: "Set the environment variable `CLAUDE_HEADLESS=true` before running the command.",
      C: 'Redirect stdin from `/dev/null`: `claude "Analyze this pull request for security issues" < /dev/null`',
      D: 'Add the `--batch` flag: `claude --batch "Analyze this pull request for security issues"`',
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "The `-p` (or `--print`) flag is the documented way to run Claude Code in non-interactive mode. It processes the prompt, outputs the result to stdout, and exits without waiting for user input — exactly what CI/CD pipelines require.",
      distractors: {
        B: "References a non-existent feature.",
        D: "References a non-existent feature.",
        C: "A Unix workaround that doesn't properly address Claude Code's command syntax.",
      },
    },
    sourceRef: "Official Sample Q10",
  },
  {
    id: "official-q11",
    scenario: "claude-code-ci",
    domain: "prompt-engineering",
    taskRef: "4.5",
    playbookDomain: "developer-productivity",
    patterns: ["batch-api-routing"],
    challenge: "cost",
    goldenRule: "batch-routing",
    difficulty: 2,
    question:
      "Your team wants to reduce API costs for automated analysis. Currently, real-time Claude calls power two workflows: (1) a blocking pre-merge check that must complete before developers can merge, and (2) a technical debt report generated overnight for review the next morning. Your manager proposes switching both to the Message Batches API for its 50% cost savings. How should you evaluate this proposal?",
    options: {
      A: "Use batch processing for the technical debt reports only; keep real-time calls for pre-merge checks.",
      B: "Switch both workflows to batch processing with status polling to check for completion.",
      C: "Keep real-time calls for both workflows to avoid batch result ordering issues.",
      D: "Switch both to batch processing with a timeout fallback to real-time if batches take too long.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "The Message Batches API offers 50% cost savings but has processing times up to 24 hours with no guaranteed latency SLA. This makes it unsuitable for blocking pre-merge checks where developers wait for results, but ideal for overnight batch jobs like technical debt reports.",
      distractors: {
        B: 'Relying on "often faster" completion isn\'t acceptable for blocking workflows.',
        C: "Reflects a misconception — batch results can be correlated using custom_id fields.",
        D: "Adds unnecessary complexity when the simpler solution is matching each API to its appropriate use case.",
      },
    },
    sourceRef: "Official Sample Q11",
  },
  {
    id: "official-q12",
    scenario: "claude-code-ci",
    domain: "prompt-engineering",
    taskRef: "4.6",
    playbookDomain: "developer-productivity",
    patterns: ["multi-pass-review"],
    difficulty: 2,
    question:
      "A pull request modifies 14 files across the stock tracking module. Your single-pass review analyzing all files together produces inconsistent results: detailed feedback for some files but superficial comments for others, obvious bugs missed, and contradictory feedback — flagging a pattern as problematic in one file while approving identical code elsewhere in the same PR. How should you restructure the review?",
    options: {
      A: "Split into focused passes: analyze each file individually for local issues, then run a separate integration-focused pass examining cross-file data flow.",
      B: "Require developers to split large PRs into smaller submissions of 3-4 files before the automated review runs.",
      C: "Switch to a higher-tier model with a larger context window to give all 14 files adequate attention in one pass.",
      D: "Run three independent review passes on the full PR and only flag issues that appear in at least two of the three runs.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Splitting reviews into focused passes directly addresses the root cause: attention dilution when processing many files at once. File-by-file analysis ensures consistent depth, while a separate integration pass catches cross-file issues.",
      distractors: {
        B: "Shifts burden to developers without improving the system.",
        C: "Misunderstands that larger context windows don't solve attention quality issues.",
        D: "Would actually suppress detection of real bugs by requiring consensus on issues that may only be caught intermittently.",
      },
    },
    sourceRef: "Official Sample Q12",
  },
];

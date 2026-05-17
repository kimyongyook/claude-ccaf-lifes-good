import type { Question } from "@/types";

// Developer Productivity scenario — no official sample Qs, so seeding from scratch.

export const DEVELOPER_PRODUCTIVITY_QUESTIONS: Question[] = [
  {
    id: "dp-q1",
    scenario: "developer-productivity",
    domain: "tool-design-mcp",
    taskRef: "2.5",
    playbookDomain: "developer-productivity",
    patterns: ["granular-mcp-tools"],
    difficulty: 2,
    question:
      "Engineers report your agent uses built-in `Bash` to run `find ... | xargs sed -i` for refactors instead of your `safe_rename_symbol` MCP tool. The MCP tool understands the AST and avoids partial matches. What change makes the agent prefer the safe tool?",
    options: {
      A: "Expand the MCP tool's description to spell out its AST-awareness, what it correctly handles (string literals, comments, partial matches in unrelated files), and when to prefer it over text-substitution tools.",
      B: "Disable Bash entirely in this agent's `allowedTools`.",
      C: "Rename the tool to `BASH_BUT_SAFER`.",
      D: "Add a CLAUDE.md note saying 'avoid sed for renames.'",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Tool descriptions are the primary mechanism for tool selection. Spelling out AST-awareness and contrasting it with text substitution gives the model a clear basis to choose correctly.",
      distractors: {
        B: "Disabling Bash breaks many legitimate workflows.",
        C: "Naming hacks don't change tool-selection reasoning.",
        D: "CLAUDE.md notes help, but the right place to influence per-call selection is the tool description.",
      },
    },
  },
  {
    id: "dp-q2",
    scenario: "developer-productivity",
    domain: "context-reliability",
    taskRef: "5.4",
    playbookDomain: "developer-productivity",
    patterns: ["scratchpad-md"],
    challenge: "token-bloat",
    difficulty: 3,
    question:
      "An engineer is in a 45-minute investigation session. The agent's answers about earlier discoveries have become inconsistent — sometimes correct, sometimes referring to 'typical patterns' rather than the specific classes already identified. What pattern stabilizes the session?",
    options: {
      A: "Have the agent maintain a `scratchpad.md` file recording key findings, architectural maps, and decisions, and reference it before answering subsequent questions.",
      B: "Run `/compact` aggressively to keep context small.",
      C: "Restart the session every 15 minutes.",
      D: "Switch to a model with a larger context window.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Long-session degradation is fixed by externalizing key findings to a dense structured file the agent re-reads. Beats letting truths erode in conversation noise.",
      distractors: {
        B: "/compact summarizes; summaries lose the specific class names you need.",
        C: "Loses momentum; the engineer has to rebuild context every restart.",
        D: "Bigger windows postpone but don't eliminate degradation.",
      },
    },
  },
  {
    id: "dp-q3",
    scenario: "developer-productivity",
    domain: "agentic-architecture",
    taskRef: "1.7",
    playbookDomain: "developer-productivity",
    patterns: ["fork-session-ab"],
    difficulty: 2,
    question:
      "An engineer wants to compare two refactoring strategies (extract microservice vs in-place restructure) for the same module. They've already done shared analysis. Running both explorations in one thread mixes context. What's the right tool?",
    options: {
      A: "Use `fork_session` to create two independent branches from the shared analysis baseline so each strategy can be explored without context contamination.",
      B: "Use two separate `--resume <session>` invocations.",
      C: "Open two terminals and run Claude Code in each.",
      D: "Do the analyses sequentially and `/compact` between them.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "fork_session is purpose-built for this: independent branches from a common baseline, with no cross-contamination.",
      distractors: {
        B: "--resume continues one session; doesn't create branches.",
        C: "Two terminals lose the shared baseline analysis.",
        D: "/compact loses analysis details and isn't a branching primitive.",
      },
    },
  },
  {
    id: "dp-q4",
    scenario: "developer-productivity",
    domain: "agentic-architecture",
    taskRef: "1.7",
    playbookDomain: "developer-productivity",
    patterns: ["named-session-resume"],
    difficulty: 2,
    question:
      "An engineer wants to continue yesterday's exploration of a legacy module. Yesterday's tool results referenced specific files — three of which were modified overnight by a teammate's merged PR. What's the correct resumption strategy?",
    options: {
      A: "Resume the session with `--resume <session-name>` but explicitly tell the agent which specific files changed and what the changes were, prompting targeted re-analysis.",
      B: "Resume the session and trust the agent to figure out what's different.",
      C: "Start a fresh session with no carryover.",
      D: "Resume the session and run `/compact` to drop any potentially stale data.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Resume preserves valid context; explicit notification of file changes triggers targeted re-reads. Best of both worlds — no wasted re-exploration, no stale data.",
      distractors: {
        B: "The agent has no way to detect overnight changes on its own.",
        C: "Loses valid context unnecessarily; previous mapping work is wasted.",
        D: "/compact summarizes context; it doesn't surface that specific files changed.",
      },
    },
  },
  {
    id: "dp-q5",
    scenario: "developer-productivity",
    domain: "tool-design-mcp",
    taskRef: "2.5",
    playbookDomain: "developer-productivity",
    patterns: ["granular-mcp-tools"],
    difficulty: 1,
    question:
      "You want to find every place in the codebase that imports a specific module. Among built-in tools, which is most efficient?",
    options: {
      A: "`Grep` for the import statement string across files.",
      B: "`Read` every file in the project and let the agent scan.",
      C: "`Glob` for files matching the module path.",
      D: "Run a shell command via `Bash`: `node -e 'require.resolve(...)'`.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Grep is purpose-built for content search across files. It finds import statement strings directly.",
      distractors: {
        B: "Reading every file consumes massive context and is exactly the anti-pattern the directed-exploration pattern warns against.",
        C: "Glob matches file paths, not file content.",
        D: "Node's require.resolve is a runtime resolver, not a static analyzer.",
      },
    },
  },
  {
    id: "dp-q6",
    scenario: "developer-productivity",
    domain: "claude-code-workflows",
    taskRef: "3.3",
    playbookDomain: "developer-productivity",
    patterns: ["claude-rules-glob-paths"],
    difficulty: 2,
    question:
      "Your codebase has Python test files (`*_test.py`) and TypeScript test files (`*.test.tsx`) spread across all directories. You want different test-writing conventions to apply to each, automatically. What's the maintainable mechanism?",
    options: {
      A: 'Two `.claude/rules/*.md` files with YAML frontmatter `paths: ["**/*_test.py"]` and `paths: ["**/*.test.tsx"]`, each containing the language-specific conventions.',
      B: "A monolithic root `CLAUDE.md` with sections for each language.",
      C: "A subdirectory `CLAUDE.md` in every test directory.",
      D: "Two skills — one for Python tests, one for TS tests — invoked manually.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Glob-pattern path rules load conditionally based on the file being edited, regardless of where it lives in the tree.",
      distractors: {
        B: "Relies on the model to pick the right section by inference.",
        C: "Files are spread across all directories — placing CLAUDE.md in each is unmaintainable.",
        D: "Skills require explicit invocation; the goal is automatic application.",
      },
    },
  },
  {
    id: "dp-q7",
    scenario: "developer-productivity",
    domain: "agentic-architecture",
    taskRef: "1.6",
    playbookDomain: "developer-productivity",
    patterns: ["prompt-chaining-vs-adaptive"],
    difficulty: 2,
    question:
      'A request: "add comprehensive tests to this legacy codebase." Should you use fixed prompt chaining or adaptive decomposition?',
    options: {
      A: "Adaptive: first map the codebase, identify high-impact areas, then create a prioritized test plan that adjusts as the agent discovers more.",
      B: "Fixed chain: discover → write tests → run tests → fix failures.",
      C: "Both run in parallel and merge results.",
      D: "Single-call: pass the whole codebase and ask for comprehensive tests.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Open-ended exploration (where 'comprehensive' depends on what's discovered) suits adaptive decomposition. The plan emerges from findings.",
      distractors: {
        B: "Fixed chains work for known shapes; not for open-ended scoping.",
        C: "Parallel doesn't help when the subtasks depend on intermediate findings.",
        D: "Drops everything into context; loses systematic exploration.",
      },
    },
  },
  {
    id: "dp-q8",
    scenario: "developer-productivity",
    domain: "context-reliability",
    taskRef: "5.4",
    playbookDomain: "developer-productivity",
    patterns: ["explore-subagent"],
    challenge: "token-bloat",
    difficulty: 2,
    question:
      "Mid-investigation, the agent needs to read 8 utility files to understand a refactor's impact. Reading them in the main session will push it near context limits. What's the right delegation?",
    options: {
      A: "Spawn the Explore subagent to read and summarize the 8 files in isolation; receive a compact summary back.",
      B: "Read all 8 in the main agent and accept the cost.",
      C: "Skip reading and proceed with the refactor.",
      D: "Read 1 file at a time with `/compact` after each.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Subagent delegation for verbose discovery is the canonical pattern — main agent stays focused, subagent absorbs the verbose reads.",
      distractors: {
        B: "Burns the main context before the actual refactor work.",
        C: "Refactoring without impact understanding is high-risk.",
        D: "Lossy summaries between reads, more session friction than benefit.",
      },
    },
  },
];

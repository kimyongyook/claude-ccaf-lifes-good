import type { Question } from "@/types";

// Claude Code for CI — beyond official Q10/Q11/Q12.

export const CI_QUESTIONS: Question[] = [
  {
    id: "ci-q1",
    scenario: "claude-code-ci",
    domain: "claude-code-workflows",
    taskRef: "3.6",
    playbookDomain: "developer-productivity",
    patterns: ["ci-print-flag"],
    difficulty: 2,
    question:
      "Your CI pipeline needs Claude Code's review output to be machine-parseable so a downstream script can post inline PR comments. What flags should you combine?",
    options: {
      A: '`claude -p "..." --output-format json --json-schema review.schema.json` — non-interactive mode plus a structured-output contract the downstream parser can rely on.',
      B: '`claude --print "..." | jq .` — pipe through jq and trust the default format.',
      C: '`claude -p "..." > output.txt` — write raw text to a file and let the script grep it.',
      D: '`claude --batch "..."` — batch mode returns structured JSON.',
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "`-p` runs non-interactively; `--output-format json` produces structured output; `--json-schema` enforces the schema downstream parsers expect. This is the documented CI integration pattern.",
      distractors: {
        B: "Default output isn't guaranteed JSON; jq will fail on prose.",
        C: "Regex/grep parsing is fragile and breaks on the first prose change.",
        D: "`--batch` isn't a Claude Code flag.",
      },
    },
  },
  {
    id: "ci-q2",
    scenario: "claude-code-ci",
    domain: "prompt-engineering",
    taskRef: "4.1",
    playbookDomain: "developer-productivity",
    patterns: ["explicit-criteria-over-vague"],
    challenge: "accuracy",
    difficulty: 2,
    question:
      'Your CI code review pipeline reports too many false positives — comments like "consider edge case X" on code that already handles X. Developers stopped trusting the review. The current prompt says "be conservative and only flag high-confidence issues." What\'s the most leveraged fix?',
    options: {
      A: "Replace the vague 'be conservative' with explicit categorical criteria — e.g., 'flag only when claimed behavior contradicts actual code behavior, or when an unreferenced edge case is documented in test files.' Add severity definitions with concrete code examples.",
      B: "Ask the model to self-report a confidence score 1-10 and filter below 8.",
      C: "Switch to a smaller model that's less prone to over-flagging.",
      D: "Add an LLM-judge to re-rank the review comments after generation.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Vague instructions ('be conservative', 'high-confidence') produce inconsistent calibration. Explicit categorical criteria define what gets flagged in unambiguous terms.",
      distractors: {
        B: "LLM self-reported confidence is poorly calibrated; this is the same failure mode at a different layer.",
        C: "Model size doesn't fix unclear criteria.",
        D: "Judge models inherit the original prompt's ambiguity unless given concrete criteria themselves.",
      },
    },
  },
  {
    id: "ci-q3",
    scenario: "claude-code-ci",
    domain: "claude-code-workflows",
    taskRef: "3.6",
    playbookDomain: "developer-productivity",
    patterns: ["multi-pass-review"],
    difficulty: 3,
    question:
      "A single CI invocation of Claude Code reviews a 14-file PR. Each re-run shows different issues — some files get detailed feedback, others superficial; obvious bugs missed; contradictory findings between files. What's the architectural fix?",
    options: {
      A: "Run per-file passes for local issues plus a separate cross-file integration pass for data flow; aggregate the findings.",
      B: "Run three full-PR reviews and only report findings that appear in at least two runs.",
      C: "Use a larger-context model and run a single full-PR pass.",
      D: "Require developers to split PRs into smaller submissions before review.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Attention dilution is the root cause. Per-file passes guarantee consistent depth on local issues; a focused integration pass catches cross-file effects. This is the architecture, not a workaround.",
      distractors: {
        B: "Consensus suppresses real intermittent findings.",
        C: "More context capacity doesn't fix attention quality.",
        D: "Shifts work to developers; doesn't fix the review system.",
      },
    },
  },
  {
    id: "ci-q4",
    scenario: "claude-code-ci",
    domain: "prompt-engineering",
    taskRef: "4.5",
    playbookDomain: "developer-productivity",
    patterns: ["batch-api-routing"],
    challenge: "cost",
    goldenRule: "batch-routing",
    difficulty: 2,
    question:
      "Your nightly job runs Claude over ~10,000 historical PRs to generate retrospective tech-debt reports. The work isn't time-sensitive; results are reviewed the next morning. You're paying for real-time API calls. What's the most appropriate change?",
    options: {
      A: "Switch the nightly job to the Message Batches API for 50% cost savings — the 24h window is acceptable for next-morning review.",
      B: "Keep real-time; batch APIs add complexity.",
      C: "Run the job on a smaller model.",
      D: "Cache results so repeated PRs aren't re-analyzed.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Latency-tolerant, high-volume workloads are exactly what the Batches API exists for: 50% cost reduction with a 24h SLA fits next-morning review perfectly.",
      distractors: {
        B: "Complexity argument is weak; matching API to workload is a one-time switch.",
        C: "Model choice is orthogonal to real-time-vs-batch routing.",
        D: "Caching is great but doesn't address ongoing nightly cost.",
      },
    },
  },
  {
    id: "ci-q5",
    scenario: "claude-code-ci",
    domain: "claude-code-workflows",
    taskRef: "3.6",
    playbookDomain: "developer-productivity",
    patterns: ["claude-md-hierarchy"],
    difficulty: 2,
    question:
      "Your CI Claude Code job ignores team conventions (test fixture naming, error-handling style) that you've documented in `.claude/CLAUDE.md`. The job runs in a clean checkout. What's the most likely cause?",
    options: {
      A: "Verify that CI is checking out the `.claude/` directory; some CI configs gitignore or exclude dotfiles. Without it Claude has no project context.",
      B: "The CI runner needs `CLAUDE_MEMORY=1` set as an environment variable.",
      C: "CLAUDE.md only applies to interactive mode; `-p` ignores it.",
      D: "The conventions need to be inlined into the CI prompt directly.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "If `.claude/CLAUDE.md` isn't present in the working directory at runtime, Claude has nothing to load. Common CI gotcha: dotfile exclusion or shallow clone configs.",
      distractors: {
        B: "Not a real variable.",
        C: "`-p` reads CLAUDE.md normally.",
        D: "Inlining everything works but is a last resort, not the root cause.",
      },
    },
  },
  {
    id: "ci-q6",
    scenario: "claude-code-ci",
    domain: "prompt-engineering",
    taskRef: "4.6",
    playbookDomain: "developer-productivity",
    patterns: ["multi-pass-review"],
    difficulty: 3,
    question:
      "Your CI generates test cases for new code. Reviewers complain ~40% of generated tests duplicate existing test coverage. What context change reduces duplication?",
    options: {
      A: "Include the relevant existing test files in the prompt so the generator can avoid duplicating scenarios already covered.",
      B: "Ask the model to be 'creative' and avoid repetition.",
      C: "Reduce temperature so the model is more conservative.",
      D: "Generate twice as many tests so reviewers can pick the unique ones.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "The model needs visibility into existing coverage to avoid duplicating it. Providing existing test files in the prompt is the simplest, most effective fix.",
      distractors: {
        B: "Creativity instructions don't substitute for actual knowledge of existing tests.",
        C: "Temperature doesn't address what the model doesn't know.",
        D: "Doubles cost and reviewer load.",
      },
    },
  },
  {
    id: "ci-q7",
    scenario: "claude-code-ci",
    domain: "claude-code-workflows",
    taskRef: "3.6",
    playbookDomain: "developer-productivity",
    patterns: ["multi-pass-review"],
    difficulty: 2,
    question:
      "Each CI review re-runs after every push, but reviewers see the same issues flagged in every iteration even when developers explicitly resolved them in earlier rounds. How should you fix the loop?",
    options: {
      A: "Pass prior review findings into the next run's context with instructions to report only new or still-unaddressed issues — explicit awareness of what's already been raised.",
      B: "Compress prior reviews into a one-line summary.",
      C: "Run only on the diff between pushes.",
      D: "Set a cooldown so reviews only run every 4th push.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Without memory of prior rounds the agent re-discovers the same issues. Including prior findings + instruction to report new-or-unresolved breaks the loop.",
      distractors: {
        B: "Summarizing loses the precise issues prior rounds raised.",
        C: "Reviewing only diffs misses regressions and cross-file interactions.",
        D: "Cooldown doesn't fix duplication — it just spreads it out.",
      },
    },
  },
];

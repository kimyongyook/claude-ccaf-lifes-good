import type { Question } from "@/types";

// Code Generation with Claude Code — beyond official Q4/Q5/Q6.

export const CODE_GEN_QUESTIONS: Question[] = [
  {
    id: "cg-q1",
    scenario: "code-gen-claude-code",
    domain: "claude-code-workflows",
    taskRef: "3.1",
    playbookDomain: "developer-productivity",
    patterns: ["claude-md-hierarchy"],
    difficulty: 2,
    question:
      "A new engineer joined the team but Claude Code consistently ignores your team's testing conventions when running on their machine. Your existing senior engineers see the right behavior. You verified that `.claude/CLAUDE.md` in the repo contains the testing conventions and is checked into version control. What's the most likely cause?",
    options: {
      A: "The new engineer has personal instructions in `~/.claude/CLAUDE.md` that override or distract from project-level instructions; check whether user-scope content conflicts.",
      B: "Their Claude Code version is older; ask them to upgrade.",
      C: "The conventions need to be in the directory-level CLAUDE.md inside their working directory, not the project root.",
      D: 'They need to run `/memory reload` once after cloning the repo.',
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "CLAUDE.md is hierarchical: user (~/.claude/CLAUDE.md), project (.claude/CLAUDE.md), and directory. User-scope settings can introduce conflicting instructions that compete with project conventions. The /memory command can confirm which files are loaded.",
      distractors: {
        B: "Version differences rarely cause silent CLAUDE.md regressions.",
        C: "Project-level CLAUDE.md is exactly the right scope for team conventions.",
        D: "There is no such reload command; CLAUDE.md is read on session start.",
      },
    },
  },
  {
    id: "cg-q2",
    scenario: "code-gen-claude-code",
    domain: "claude-code-workflows",
    taskRef: "3.2",
    playbookDomain: "developer-productivity",
    patterns: ["skill-context-fork"],
    challenge: "token-bloat",
    difficulty: 2,
    question:
      "You're authoring a skill that performs deep codebase analysis — it can produce 5,000+ tokens of intermediate findings before returning a structured summary. You want to use this skill mid-conversation without polluting the main session's context budget. What frontmatter setting handles this?",
    options: {
      A: "Set `context: fork` in the skill's SKILL.md frontmatter so the skill runs in an isolated sub-agent and only the final return enters the main context.",
      B: "Set `quiet: true` so the skill suppresses intermediate output.",
      C: "Wrap the skill with `--compact` to auto-compact the main session after execution.",
      D: "Add `verbose: false` to the SKILL.md frontmatter.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "`context: fork` runs the skill in a separate sub-agent context. The main session sees only the skill's final output, not the intermediate exploration.",
      distractors: {
        B: "Not a real frontmatter option — and suppressing output doesn't reclaim tokens already spent.",
        C: "/compact reduces the main context after the fact; not designed as a skill setting.",
        D: "Not a real option.",
      },
    },
  },
  {
    id: "cg-q3",
    scenario: "code-gen-claude-code",
    domain: "claude-code-workflows",
    taskRef: "3.5",
    playbookDomain: "developer-productivity",
    patterns: ["iterative-refinement-examples"],
    difficulty: 2,
    question:
      "You ask Claude Code to add a `humanize_date(date)` function, but across runs the output varies — sometimes returning 'in 3 hours', sometimes '3 hours from now', sometimes 'in three hours'. Vague prose instructions like 'use a natural, friendly format' don't fix the inconsistency. What's the highest-leverage improvement?",
    options: {
      A: "Provide 2-3 concrete input/output examples in the prompt so the model can pattern-match the exact format.",
      B: "Set temperature=0 to make output deterministic.",
      C: "Rewrite the prompt with more emphatic language: 'You MUST return exactly this format.'",
      D: "Run the generation 5 times and majority-vote on the format.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "When prose interpretation is the source of variance, few-shot input/output examples eliminate ambiguity by demonstrating the exact desired format on representative cases.",
      distractors: {
        B: "Temperature=0 doesn't pin the format choice; the model still picks one of several valid prose-to-format mappings.",
        C: 'Emphatic prompts don\'t communicate the format precisely.',
        D: "Majority vote increases cost ~5× without addressing the underlying ambiguity.",
      },
    },
  },
  {
    id: "cg-q4",
    scenario: "code-gen-claude-code",
    domain: "claude-code-workflows",
    taskRef: "3.4",
    playbookDomain: "developer-productivity",
    patterns: ["plan-mode-vs-direct"],
    difficulty: 1,
    question:
      "A user reports that the date validation in `validateBirthdate(input)` accepts MM/DD/YY but should reject anything before 1900. The function is single-purpose and ~10 lines. What's the right working mode?",
    options: {
      A: "Direct execution: the scope is clear, single-file, and well-bounded.",
      B: "Plan mode: any production change deserves planning first.",
      C: "Plan mode + Explore subagent: investigate all callers before changing the function.",
      D: "Direct execution but in a fork_session for safety.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Plan mode is for architectural decisions, multi-file changes, or multiple valid approaches. A single-function fix with a clear constraint is the canonical direct-execution case.",
      distractors: {
        B: "Plan-mode overhead on trivial changes wastes effort and adds latency.",
        C: "Caller investigation is overkill for a self-contained validator change.",
        D: "fork_session is for exploring divergent approaches, not safety on small fixes.",
      },
    },
  },
  {
    id: "cg-q5",
    scenario: "code-gen-claude-code",
    domain: "claude-code-workflows",
    taskRef: "3.4",
    playbookDomain: "developer-productivity",
    patterns: ["explore-subagent"],
    challenge: "token-bloat",
    difficulty: 3,
    question:
      "You're investigating a flaky test that touches 15 files. Reading them all into the main agent's context will consume ~20K tokens and leave little budget for the actual diagnosis. What approach preserves the most reasoning capacity?",
    options: {
      A: "Use the Explore subagent to read and summarize the 15 files; the main agent receives a structured summary and continues debugging with most of its context intact.",
      B: "Read all 15 files at once with the Read tool, accepting the context cost.",
      C: "Run `/compact` after each file read to keep context size constant.",
      D: "Skip reading and ask the model to guess based on the test name.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "The Explore subagent is built for verbose discovery: it processes the files in isolation and returns a compact summary to the main session, conserving context for the actual debugging work.",
      distractors: {
        B: "Burns context that you need for diagnosis.",
        C: "/compact after each read introduces lossy summarization mid-task.",
        D: "Guessing without evidence is the antithesis of reliable debugging.",
      },
    },
  },
  {
    id: "cg-q6",
    scenario: "code-gen-claude-code",
    domain: "tool-design-mcp",
    taskRef: "2.5",
    playbookDomain: "developer-productivity",
    patterns: ["granular-mcp-tools"],
    difficulty: 2,
    question:
      "You wrote a custom MCP tool `analyze_dependencies` that returns a rich graph of import/export relationships. But the agent keeps defaulting to built-in `Grep` for dependency questions instead of calling your tool. What's the most effective fix?",
    options: {
      A: "Split `analyze_dependencies` into smaller purpose-specific tools — `list_imports`, `resolve_transitive_deps`, `detect_circular_deps` — each with descriptions that clearly state when to prefer them over text search.",
      B: "Rename `analyze_dependencies` to `MUST_USE_FOR_DEPENDENCIES`.",
      C: "Disable the built-in Grep tool for this session.",
      D: 'Add "Prefer this over Grep" at the start of the description.',
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Granular tools with specific names and detailed descriptions make tool selection deterministic. The agent picks a tool because its purpose maps clearly to the request, not because of capitalized hints.",
      distractors: {
        B: "Yelling-in-tool-names changes nothing about tool selection.",
        C: "Disabling built-ins is a heavy hammer that breaks unrelated workflows.",
        D: "Adding 'prefer this' is a prompt-level hack; granular interfaces are the durable fix.",
      },
    },
  },
  {
    id: "cg-q7",
    scenario: "code-gen-claude-code",
    domain: "claude-code-workflows",
    taskRef: "3.5",
    playbookDomain: "developer-productivity",
    patterns: ["iterative-refinement-examples"],
    difficulty: 2,
    question:
      "Claude Code wrote a parser, but it fails on edge cases A, B, and C — and each fix breaks another. The fixes interact. How should you communicate this back?",
    options: {
      A: "Send all three failing cases (with input + expected output) in a single message so the model can reason about the interactions while designing the fix.",
      B: "Address one failure per message, sequentially. Cleaner mental model.",
      C: "Ask the model to rewrite the parser from scratch.",
      D: "Send only case A; if A is fixed, B and C will probably resolve as side effects.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "When failures interact, sequential fixes thrash. Presenting all interacting constraints in one message lets the model design a coherent fix.",
      distractors: {
        B: "Independent issues can go sequentially; interacting ones cannot.",
        C: "Rewrites discard valid work and re-create old bugs.",
        D: "Hopeful but unreliable when interactions are known.",
      },
    },
  },
];

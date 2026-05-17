// Core type definitions for the CCA-F mock exam app.

// ── Identifiers ────────────────────────────────────────────────

export type DomainId =
  | "agentic-architecture"
  | "tool-design-mcp"
  | "claude-code-workflows"
  | "prompt-engineering"
  | "context-reliability";

export type PlaybookDomainId =
  | "data-extraction"
  | "customer-support"
  | "developer-productivity"
  | "multi-agent";

export type ScenarioId =
  // Official 6 (from exam guide)
  | "customer-support-resolution"
  | "code-gen-claude-code"
  | "multi-agent-research"
  | "developer-productivity"
  | "claude-code-ci"
  | "structured-data-extraction"
  // Additional 7 (from Reddit field reports)
  | "agent-tool-design"
  | "long-document-processing"
  | "claude-for-operations"
  | "conversational-ai-patterns"
  | "enterprise-knowledge-mgmt"
  | "developer-tooling-agent"
  | "code-execution-agent";

export type ChallengeId =
  | "token-bloat"
  | "latency"
  | "compliance"
  | "accuracy"
  | "cost";

export type GoldenRuleId =
  | "app-layer-intercept"
  | "batch-routing"
  | "tool-choice-enforcement"
  | "long-session-compression"
  | "goal-oriented-delegation";

export type PatternId =
  // Domain 1: Agentic Architecture / Orchestration
  | "agentic-loop-stop-reason"
  | "coordinator-subagent-hub-spoke"
  | "explicit-context-passing"
  | "parallel-subagent-spawning"
  | "programmatic-prerequisite-gate"
  | "post-tool-use-hook"
  | "pre-tool-use-intercept-hook"
  | "prompt-chaining-vs-adaptive"
  | "named-session-resume"
  | "fork-session-ab"
  | "structured-summary-handoff"
  // Domain 2: Tool Design & MCP
  | "tool-description-quality"
  | "tool-splitting-vs-consolidation"
  | "structured-error-iserror"
  | "tool-choice-forced"
  | "tool-choice-any"
  | "scoped-tool-access"
  | "mcp-project-vs-user-scope"
  | "granular-mcp-tools"
  // Domain 3: Claude Code Workflows
  | "claude-md-hierarchy"
  | "claude-rules-glob-paths"
  | "project-scoped-slash-command"
  | "skill-context-fork"
  | "plan-mode-vs-direct"
  | "explore-subagent"
  | "iterative-refinement-examples"
  | "ci-print-flag"
  // Domain 4: Prompt Engineering & Structured Output
  | "explicit-criteria-over-vague"
  | "few-shot-ambiguous-cases"
  | "tool-use-json-schema"
  | "resilient-catch-all-enum"
  | "schema-redundancy-totals"
  | "null-handling-instruction"
  | "format-only-retry-fail-fast"
  | "batch-api-routing"
  | "multi-pass-review"
  // Domain 5: Context & Reliability
  | "tool-context-pruning"
  | "scratchpad-md"
  | "filter-stale-tool-results"
  | "narrative-summary-active-verbatim"
  | "honor-immediate-escalation"
  | "ask-clarifying-identifier"
  | "structured-error-propagation"
  | "field-level-confidence-90"
  | "claim-source-mapping"
  | "shared-vector-store"
  | "format-conversion-layer"
  | "parallelization-prompt-caching";

// ── Domain objects ──────────────────────────────────────────────

export interface Domain {
  id: DomainId;
  number: 1 | 2 | 3 | 4 | 5;
  title: string;
  shortTitle: string;
  weight: number; // 0-1 (percentage of exam)
  description: string;
  taskStatementRefs: string[]; // e.g., ["1.1", "1.2", ...]
}

export interface PlaybookDomain {
  id: PlaybookDomainId;
  title: string;
  traits: string;
  examScenarios: ScenarioId[]; // which exam scenarios map here
}

export interface Scenario {
  id: ScenarioId;
  title: string;
  description: string;
  primaryDomains: DomainId[];
  playbookDomain?: PlaybookDomainId;
  isOfficial: boolean; // true for 6 official, false for 7 additional
}

export interface Challenge {
  id: ChallengeId;
  title: string;
  description: string;
  mitigation: string; // primary mitigation strategy
}

export interface GoldenRule {
  id: GoldenRuleId;
  number: 1 | 2 | 3 | 4 | 5;
  title: string;
  antiPattern: string;
  pattern: string;
  description: string;
}

export interface Pattern {
  id: PatternId;
  title: string;
  domain: DomainId;
  playbookDomain?: PlaybookDomainId;
  challenge?: ChallengeId;
  goldenRule?: GoldenRuleId;
  antiPattern: string;
  pattern: string;
  whenToUse: string;
  sourceRef?: string; // e.g., "Playbook p.12" or "Exam Guide Task 1.4"
}

export interface TaskStatement {
  ref: string; // e.g., "1.4"
  domain: DomainId;
  title: string;
  knowledge: string[];
  skills: string[];
}

// ── Question ────────────────────────────────────────────────────

export type AnswerLetter = "A" | "B" | "C" | "D";

export interface QuestionOptions {
  A: string;
  B: string;
  C: string;
  D: string;
}

export interface DistractorRationale {
  A?: string;
  B?: string;
  C?: string;
  D?: string;
}

export interface Question {
  id: string;

  // Classification
  scenario: ScenarioId;
  domain: DomainId;
  taskRef: string; // e.g., "1.4"

  // Playbook mapping
  playbookDomain?: PlaybookDomainId;
  patterns: PatternId[];
  challenge?: ChallengeId;
  goldenRule?: GoldenRuleId;

  // Body
  difficulty: 1 | 2 | 3;
  question: string;
  options: QuestionOptions;
  correctAnswer: AnswerLetter;
  explanation: {
    correct: string;
    distractors: DistractorRationale;
  };
  sourceRef?: string; // e.g., "Official Sample Q1"
}

// ── Exam session & results ──────────────────────────────────────

export type ExamMode = "practice" | "exam" | "drill";

export interface AnswerRecord {
  questionId: string;
  selectedAnswer: AnswerLetter | null;
  correct: boolean;
  timeSpentMs?: number;
  bookmarked?: boolean;
}

export interface ExamSession {
  id: string; // local id (timestamp-based)
  mode: ExamMode;
  scenarioIds: ScenarioId[]; // selected scenarios for this session
  questionIds: string[];
  answers: Record<string, AnswerRecord>; // questionId -> record
  startedAt: number;
  finishedAt?: number;
  timeRemainingMs?: number; // for exam mode
}

export interface DomainScore {
  domain: DomainId;
  total: number;
  correct: number;
  weight: number;
  accuracy: number; // 0-1
  weightedScore: number; // for scaled calculation
}

export interface PatternScore {
  pattern: PatternId;
  total: number;
  correct: number;
  accuracy: number;
}

export interface ChallengeScore {
  challenge: ChallengeId;
  total: number;
  correct: number;
  accuracy: number;
}

export interface ExamResult {
  sessionId: string;
  rawCorrect: number;
  rawTotal: number;
  rawPercent: number;
  scaledScore: number; // 100-1000
  passed: boolean; // scaledScore >= 720
  durationMs: number;
  perDomain: DomainScore[];
  perPattern: PatternScore[];
  perChallenge: ChallengeScore[];
  perScenario: Array<{
    scenario: ScenarioId;
    total: number;
    correct: number;
    accuracy: number;
  }>;
  weaknesses: Array<{
    type: "domain" | "pattern" | "challenge";
    id: string;
    accuracy: number;
    note: string;
  }>;
  completedAt: number;
}

import type {
  DomainId,
  ExamSession,
  ExamMode,
  PatternId,
  Question,
  ScenarioId,
} from "@/types";
import { ALL_QUESTIONS, QUESTIONS_BY_SCENARIO } from "./data/questions";
import { OFFICIAL_SCENARIOS, SCENARIOS } from "./data/scenarios";

export const EXAM_TOTAL_QUESTIONS = 60;
export const EXAM_DURATION_MINUTES = 90;
export const EXAM_DURATION_MS = EXAM_DURATION_MINUTES * 60 * 1000;
export const EXAM_SCENARIOS_PER_SESSION = 4;
export const EXAM_QUESTIONS_PER_SCENARIO = 15;

// ── Helpers ────────────────────────────────────────────────────

function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickN<T>(arr: readonly T[], n: number): T[] {
  return shuffle(arr).slice(0, n);
}

function newSessionId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// ── Exam mode: 60 questions / 4 scenarios ─────────────────────

export interface BuildExamOptions {
  /** Force a specific set of scenarios (testing). Default: random 4 from full pool. */
  scenarios?: ScenarioId[];
  /** Use only the 6 official scenarios. */
  officialOnly?: boolean;
}

export function buildExamSession(opts: BuildExamOptions = {}): ExamSession {
  const scenarioPool = opts.officialOnly ? OFFICIAL_SCENARIOS : SCENARIOS;
  const scenarios =
    opts.scenarios && opts.scenarios.length === EXAM_SCENARIOS_PER_SESSION
      ? opts.scenarios
      : (pickN(scenarioPool, EXAM_SCENARIOS_PER_SESSION).map((s) => s.id) as ScenarioId[]);

  const questionIds: string[] = [];
  for (const sid of scenarios) {
    const pool = QUESTIONS_BY_SCENARIO[sid] ?? [];
    const picked = pickN(pool, EXAM_QUESTIONS_PER_SCENARIO);
    for (const q of picked) questionIds.push(q.id);
  }

  // If short, top up from remaining questions to reach 60.
  if (questionIds.length < EXAM_TOTAL_QUESTIONS) {
    const used = new Set(questionIds);
    const remaining = ALL_QUESTIONS.filter((q) => !used.has(q.id));
    const fill = pickN(remaining, EXAM_TOTAL_QUESTIONS - questionIds.length);
    for (const q of fill) questionIds.push(q.id);
  }

  return {
    id: newSessionId("exam"),
    mode: "exam",
    scenarioIds: scenarios,
    questionIds,
    answers: {},
    startedAt: Date.now(),
    timeRemainingMs: EXAM_DURATION_MS,
  };
}

// ── Practice mode: filtered question list ─────────────────────

export interface BuildPracticeOptions {
  scenarios?: ScenarioId[];
  domains?: DomainId[];
  patterns?: PatternId[];
  /** Maximum number of questions to pick. Default: all matching. */
  limit?: number;
}

export function buildPracticeSession(
  opts: BuildPracticeOptions = {},
): ExamSession {
  let pool = ALL_QUESTIONS;
  if (opts.scenarios?.length) {
    const set = new Set(opts.scenarios);
    pool = pool.filter((q) => set.has(q.scenario));
  }
  if (opts.domains?.length) {
    const set = new Set(opts.domains);
    pool = pool.filter((q) => set.has(q.domain));
  }
  if (opts.patterns?.length) {
    const set = new Set(opts.patterns);
    pool = pool.filter((q) => q.patterns.some((p) => set.has(p)));
  }

  const picked = pickN(pool, opts.limit ?? pool.length);

  return {
    id: newSessionId("practice"),
    mode: "practice",
    scenarioIds: Array.from(new Set(picked.map((q) => q.scenario))),
    questionIds: picked.map((q) => q.id),
    answers: {},
    startedAt: Date.now(),
  };
}

// ── Drill mode: practice a specific pattern ───────────────────

export function buildDrillSession(patternId: PatternId): ExamSession {
  const pool = ALL_QUESTIONS.filter((q) => q.patterns.includes(patternId));
  return {
    id: newSessionId("drill"),
    mode: "drill",
    scenarioIds: Array.from(new Set(pool.map((q) => q.scenario))),
    questionIds: pool.map((q) => q.id),
    answers: {},
    startedAt: Date.now(),
  };
}

// ── Resolve questions from session ────────────────────────────

export function sessionQuestions(session: ExamSession): Question[] {
  const byId = Object.fromEntries(ALL_QUESTIONS.map((q) => [q.id, q]));
  return session.questionIds
    .map((id) => byId[id])
    .filter((q): q is Question => Boolean(q));
}

export function sessionModeLabel(mode: ExamMode): string {
  return mode === "exam"
    ? "Exam"
    : mode === "practice"
      ? "Practice"
      : "Drill";
}

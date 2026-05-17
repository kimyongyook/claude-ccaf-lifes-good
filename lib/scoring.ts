import type {
  AnswerRecord,
  ChallengeId,
  ChallengeScore,
  DomainId,
  DomainScore,
  ExamResult,
  ExamSession,
  PatternId,
  PatternScore,
  Question,
  ScenarioId,
} from "@/types";
import { DOMAINS } from "./data/domains";

export const PASSING_SCALED = 720;

/**
 * Convert raw percent correct (0-1) to scaled score (100-1000) using
 * anchored piecewise: 0-72% → 100-720, 72-100% → 720-1000.
 *
 * Anthropic does not publish the exact scaling formula. This is an
 * approximation anchored at the documented pass threshold (720 at ~72%).
 */
export function toScaledScore(rawPercent: number): number {
  const clamped = Math.max(0, Math.min(1, rawPercent));
  if (clamped <= 0.72) {
    // 0 .. 0.72  →  100 .. 720
    const ratio = clamped / 0.72;
    return Math.round(100 + ratio * (720 - 100));
  }
  // 0.72 .. 1.0  →  720 .. 1000
  const ratio = (clamped - 0.72) / (1 - 0.72);
  return Math.round(720 + ratio * (1000 - 720));
}

/**
 * Inverse of toScaledScore — used for "how many more correct to pass"
 * calculations on the results page.
 */
export function scaledToRawPercent(scaled: number): number {
  const s = Math.max(100, Math.min(1000, scaled));
  if (s <= 720) {
    return ((s - 100) / (720 - 100)) * 0.72;
  }
  return 0.72 + ((s - 720) / (1000 - 720)) * (1 - 0.72);
}

interface ScoreInput {
  session: ExamSession;
  questions: Question[]; // questions in the session order
}

export function computeResult({ session, questions }: ScoreInput): ExamResult {
  const records = questions.map((q) => session.answers[q.id]).filter(Boolean) as AnswerRecord[];
  const total = questions.length;
  const correct = records.filter((r) => r.correct).length;
  const rawPercent = total > 0 ? correct / total : 0;
  const scaled = toScaledScore(rawPercent);

  const perDomain = computePerDomain(questions, session.answers);
  const perPattern = computePerPattern(questions, session.answers);
  const perChallenge = computePerChallenge(questions, session.answers);
  const perScenario = computePerScenario(questions, session.answers);

  const weaknesses = identifyWeaknesses({
    perDomain,
    perPattern,
    perChallenge,
  });

  const durationMs =
    (session.finishedAt ?? Date.now()) - session.startedAt;

  return {
    sessionId: session.id,
    rawCorrect: correct,
    rawTotal: total,
    rawPercent,
    scaledScore: scaled,
    passed: scaled >= PASSING_SCALED,
    durationMs,
    perDomain,
    perPattern,
    perChallenge,
    perScenario,
    weaknesses,
    completedAt: session.finishedAt ?? Date.now(),
  };
}

function computePerDomain(
  questions: Question[],
  answers: Record<string, AnswerRecord>,
): DomainScore[] {
  const groups = new Map<DomainId, { total: number; correct: number }>();
  for (const q of questions) {
    const g = groups.get(q.domain) ?? { total: 0, correct: 0 };
    g.total++;
    if (answers[q.id]?.correct) g.correct++;
    groups.set(q.domain, g);
  }
  return DOMAINS.map((d) => {
    const g = groups.get(d.id) ?? { total: 0, correct: 0 };
    const accuracy = g.total > 0 ? g.correct / g.total : 0;
    return {
      domain: d.id,
      total: g.total,
      correct: g.correct,
      weight: d.weight,
      accuracy,
      weightedScore: accuracy * d.weight,
    };
  });
}

function computePerPattern(
  questions: Question[],
  answers: Record<string, AnswerRecord>,
): PatternScore[] {
  const groups = new Map<PatternId, { total: number; correct: number }>();
  for (const q of questions) {
    for (const p of q.patterns) {
      const g = groups.get(p) ?? { total: 0, correct: 0 };
      g.total++;
      if (answers[q.id]?.correct) g.correct++;
      groups.set(p, g);
    }
  }
  return Array.from(groups.entries()).map(([pattern, g]) => ({
    pattern,
    total: g.total,
    correct: g.correct,
    accuracy: g.total > 0 ? g.correct / g.total : 0,
  }));
}

function computePerChallenge(
  questions: Question[],
  answers: Record<string, AnswerRecord>,
): ChallengeScore[] {
  const groups = new Map<ChallengeId, { total: number; correct: number }>();
  for (const q of questions) {
    if (!q.challenge) continue;
    const g = groups.get(q.challenge) ?? { total: 0, correct: 0 };
    g.total++;
    if (answers[q.id]?.correct) g.correct++;
    groups.set(q.challenge, g);
  }
  return Array.from(groups.entries()).map(([challenge, g]) => ({
    challenge,
    total: g.total,
    correct: g.correct,
    accuracy: g.total > 0 ? g.correct / g.total : 0,
  }));
}

function computePerScenario(
  questions: Question[],
  answers: Record<string, AnswerRecord>,
) {
  const groups = new Map<ScenarioId, { total: number; correct: number }>();
  for (const q of questions) {
    const g = groups.get(q.scenario) ?? { total: 0, correct: 0 };
    g.total++;
    if (answers[q.id]?.correct) g.correct++;
    groups.set(q.scenario, g);
  }
  return Array.from(groups.entries()).map(([scenario, g]) => ({
    scenario,
    total: g.total,
    correct: g.correct,
    accuracy: g.total > 0 ? g.correct / g.total : 0,
  }));
}

function identifyWeaknesses({
  perDomain,
  perPattern,
  perChallenge,
}: {
  perDomain: DomainScore[];
  perPattern: PatternScore[];
  perChallenge: ChallengeScore[];
}): ExamResult["weaknesses"] {
  const out: ExamResult["weaknesses"] = [];

  // Domain weaknesses: accuracy below 0.65 with at least 3 questions in domain
  for (const d of perDomain) {
    if (d.total >= 3 && d.accuracy < 0.65) {
      out.push({
        type: "domain",
        id: d.domain,
        accuracy: d.accuracy,
        note: `Below 65% on ${Math.round(d.weight * 100)}%-weighted domain. Reviewing this area improves overall scaled score most.`,
      });
    }
  }

  // Pattern weaknesses: <50% with at least 2 questions
  for (const p of perPattern) {
    if (p.total >= 2 && p.accuracy < 0.5) {
      out.push({
        type: "pattern",
        id: p.pattern,
        accuracy: p.accuracy,
        note: "Pattern-specific judgment gap. Study the anti-pattern vs pattern contrast.",
      });
    }
  }

  // Challenge weaknesses: <55% with at least 2 questions
  for (const c of perChallenge) {
    if (c.total >= 2 && c.accuracy < 0.55) {
      out.push({
        type: "challenge",
        id: c.challenge,
        accuracy: c.accuracy,
        note: "Constraint-resolution gap. Review the Architect's Reference Matrix row for this constraint.",
      });
    }
  }

  return out.sort((a, b) => a.accuracy - b.accuracy);
}

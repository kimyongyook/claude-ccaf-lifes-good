import type { Question } from "@/types";
import { OFFICIAL_SAMPLE_QUESTIONS } from "./00-official-samples";
import { CUSTOMER_SUPPORT_QUESTIONS } from "./customer-support";
import { CODE_GEN_QUESTIONS } from "./code-gen";
import { MULTI_AGENT_QUESTIONS } from "./multi-agent";
import { DEVELOPER_PRODUCTIVITY_QUESTIONS } from "./developer-productivity";
import { CI_QUESTIONS } from "./ci";
import { EXTRACTION_QUESTIONS } from "./extraction";
import { ADDITIONAL_QUESTIONS } from "./additional";
import { EXTRAS_QUESTIONS } from "./extras";

export const ALL_QUESTIONS: Question[] = [
  ...OFFICIAL_SAMPLE_QUESTIONS,
  ...CUSTOMER_SUPPORT_QUESTIONS,
  ...CODE_GEN_QUESTIONS,
  ...MULTI_AGENT_QUESTIONS,
  ...DEVELOPER_PRODUCTIVITY_QUESTIONS,
  ...CI_QUESTIONS,
  ...EXTRACTION_QUESTIONS,
  ...ADDITIONAL_QUESTIONS,
  ...EXTRAS_QUESTIONS,
];

export const QUESTION_BY_ID = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q]),
) as Record<string, Question>;

export const QUESTIONS_BY_SCENARIO = ALL_QUESTIONS.reduce(
  (acc, q) => {
    (acc[q.scenario] ??= []).push(q);
    return acc;
  },
  {} as Record<import("@/types").ScenarioId, Question[]>,
);

export const QUESTIONS_BY_DOMAIN = ALL_QUESTIONS.reduce(
  (acc, q) => {
    (acc[q.domain] ??= []).push(q);
    return acc;
  },
  {} as Record<import("@/types").DomainId, Question[]>,
);

export const QUESTIONS_BY_PATTERN = ALL_QUESTIONS.reduce(
  (acc, q) => {
    for (const p of q.patterns) {
      (acc[p] ??= []).push(q);
    }
    return acc;
  },
  {} as Record<import("@/types").PatternId, Question[]>,
);

export { OFFICIAL_SAMPLE_QUESTIONS };

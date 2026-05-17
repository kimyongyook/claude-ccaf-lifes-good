import type { Question } from "@/types";

// Structured Data Extraction — no official samples, seed from scratch.

export const EXTRACTION_QUESTIONS: Question[] = [
  {
    id: "ex-q1",
    scenario: "structured-data-extraction",
    domain: "prompt-engineering",
    taskRef: "4.3",
    playbookDomain: "data-extraction",
    patterns: ["tool-use-json-schema"],
    difficulty: 1,
    question:
      "You're extracting customer information from invoices. You instructed the model in prose to return JSON; ~6% of responses have malformed JSON (trailing commas, unescaped quotes). What eliminates this class of error?",
    options: {
      A: "Define an extraction tool whose input parameters are a JSON schema, and read the structured arguments from `tool_use` — the SDK guarantees schema-valid output.",
      B: "Add 'output valid JSON only' three times in the system prompt.",
      C: "Switch to a model with stronger JSON capability.",
      D: "Post-process malformed JSON with a regex fixer.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Tool-use with a JSON schema makes structurally invalid JSON a non-event — the API enforces it. This is the durable fix.",
      distractors: {
        B: "Repetition doesn't make probabilistic JSON deterministic.",
        C: "Even strong models occasionally produce malformed JSON when free-form prose. Tool use solves it at the API layer.",
        D: "Regex fixers create silent data corruption.",
      },
    },
  },
  {
    id: "ex-q2",
    scenario: "structured-data-extraction",
    domain: "prompt-engineering",
    taskRef: "4.3",
    playbookDomain: "data-extraction",
    patterns: ["resilient-catch-all-enum"],
    challenge: "accuracy",
    difficulty: 2,
    question:
      'Your real-estate extraction schema uses `property_type: enum["house", "apartment", "condo", "townhouse"]`. New listings keep failing validation on "studio" and "converted warehouse". What schema change is more durable than continually expanding the enum?',
    options: {
      A: 'Add `"other"` to the enum and a `property_type_detail: string` field. Unknown types capture as `{ property_type: "other", property_type_detail: "studio" }` instead of failing.',
      B: "Make the enum a free-form string.",
      C: "Wrap the field in `try/except` on the consumer side.",
      D: "Add the next 20 most common edge cases to the enum.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        'A resilient catch-all (`"other"` + detail string) gracefully captures unanticipated values while preserving structure for known ones. Schema evolves without breaking.',
      distractors: {
        B: "Free-form string loses the validation benefit entirely.",
        C: "Pushes the burden downstream and corrupts data on parse.",
        D: "Whack-a-mole; new edge cases will arrive.",
      },
    },
  },
  {
    id: "ex-q3",
    scenario: "structured-data-extraction",
    domain: "prompt-engineering",
    taskRef: "4.4",
    playbookDomain: "data-extraction",
    patterns: ["schema-redundancy-totals"],
    challenge: "accuracy",
    difficulty: 3,
    question:
      "18% of invoice extractions show line items that don't sum to the stated grand total — OCR errors. Pure schema validation passes because each field individually is well-formed. How do you catch the semantic discrepancy?",
    options: {
      A: "Add both `calculated_total` (model sums line items) and `stated_total` (extracted from page) to the schema; flag for human review when they mismatch.",
      B: "Re-extract every invoice twice and compare.",
      C: "Throw out invoices with low confidence scores.",
      D: "Tighten the JSON schema with min/max constraints.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Schema redundancy — two derivations of the same fact — surfaces semantic errors that single-field validation can't. Mismatch is the routing signal.",
      distractors: {
        B: "Doubles cost without catching same-direction OCR errors.",
        C: "Confidence is poorly calibrated for OCR-level transcription errors.",
        D: "Range checks don't detect summation errors.",
      },
    },
  },
  {
    id: "ex-q4",
    scenario: "structured-data-extraction",
    domain: "prompt-engineering",
    taskRef: "4.2",
    playbookDomain: "data-extraction",
    patterns: ["null-handling-instruction"],
    difficulty: 2,
    question:
      "You extract `attendee_count` from event descriptions. ~8% of descriptions don't mention attendees, but the model invents plausible numbers (e.g., 500) anyway. The field is already nullable in the schema. What's the prompting fix?",
    options: {
      A: "Add an explicit prompt instruction: 'If attendee count is not directly stated in the source text, return null.' Reinforce with few-shot examples showing null outputs for unstated cases.",
      B: "Set temperature=0 so the model is consistent.",
      C: "Remove the field from the schema for events that don't mention attendance.",
      D: "Increase the field's importance with 'CRITICAL FIELD' in the schema description.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Nullable schema fields permit but don't compel null returns. Explicit instructions + few-shot examples teach the model that 'not stated' should return null, not a plausible guess.",
      distractors: {
        B: "Temperature doesn't address the underlying tendency to hallucinate plausible values.",
        C: "Schema can't dynamically include/exclude fields per document.",
        D: "Capitalized importance hints don't change null-vs-hallucinate behavior.",
      },
    },
  },
  {
    id: "ex-q5",
    scenario: "structured-data-extraction",
    domain: "prompt-engineering",
    taskRef: "4.4",
    playbookDomain: "data-extraction",
    patterns: ["format-only-retry-fail-fast"],
    difficulty: 2,
    question:
      'Your validation-retry loop tries 5 retries with the validation error appended each time. Some documents fail all 5 retries; analysis shows they reference data that simply isn\'t in the document (e.g., "see Annex C" but Annex C wasn\'t provided). What\'s the right behavior?',
    options: {
      A: "Distinguish format/structural errors (retry-effective) from missing-information errors (fail-fast); for missing info, mark the record incomplete and route it for human handling.",
      B: "Increase retries to 10.",
      C: "Use a stronger model for retries.",
      D: "Loosen the schema so missing fields are accepted.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Retries help when output format is the issue. They don't help when the source genuinely lacks the information. Recognize the difference and fail fast on the latter.",
      distractors: {
        B: "More retries on missing information just costs more.",
        C: "Stronger models can't extract information that isn't there.",
        D: "Loosens data quality silently across all documents, not just the problematic ones.",
      },
    },
  },
  {
    id: "ex-q6",
    scenario: "structured-data-extraction",
    domain: "context-reliability",
    taskRef: "5.5",
    playbookDomain: "data-extraction",
    patterns: ["field-level-confidence-90"],
    difficulty: 3,
    question:
      "You want to auto-process high-confidence extractions and route low-confidence ones for human review. Aggregate accuracy is 97% overall — should you automate based on this?",
    options: {
      A: "No — aggregate hides per-segment failures. Output field-level confidence scores calibrated with labeled data, validate accuracy by document type and field, then automate where high-confidence subsets consistently exceed your bar.",
      B: "Yes — 97% beats human baseline, automate all extractions and audit a sample.",
      C: "Yes for fields the model self-reports >90% confidence on.",
      D: "No — fully manual review until accuracy reaches 99.9%.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "Aggregate accuracy masks systematic per-segment failures. The right approach is field-level confidence calibrated with labeled validation sets, plus per-segment accuracy verification before automating.",
      distractors: {
        B: "Aggregate quietly fails on the 3% that may concentrate in a critical document type.",
        C: "Model self-confidence is poorly calibrated without explicit calibration data.",
        D: "Throwing accuracy targets without segment-level data is impossible to meet meaningfully.",
      },
    },
  },
  {
    id: "ex-q7",
    scenario: "structured-data-extraction",
    domain: "prompt-engineering",
    taskRef: "4.5",
    playbookDomain: "data-extraction",
    patterns: ["batch-api-routing"],
    challenge: "cost",
    goldenRule: "batch-routing",
    difficulty: 2,
    question:
      "You receive ~5,000 documents daily for extraction. Downstream processing runs overnight; results are reviewed the next morning. You're currently using the real-time API. What's the right routing?",
    options: {
      A: "Submit batches every 4-6 hours via the Message Batches API. 50% cost savings, 24h SLA fits the overnight processing window.",
      B: "Keep real-time; latency-tolerant doesn't justify the batch complexity.",
      C: "Use real-time for the first 100 documents (sanity check) and batch the rest.",
      D: "Move to a smaller, cheaper model on the real-time API.",
    },
    correctAnswer: "A",
    explanation: {
      correct:
        "5,000 documents/day with overnight review is exactly the batch profile: high volume, latency-tolerant. 50% cost savings is large at this scale.",
      distractors: {
        B: "Complexity is one-time; cost saving is recurring.",
        C: "Hybrid adds operational complexity for limited additional value.",
        D: "Model choice is an orthogonal axis; doesn't address real-time-vs-batch.",
      },
    },
  },
];

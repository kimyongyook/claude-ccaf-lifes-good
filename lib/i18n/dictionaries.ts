import type { Locale } from "./types";

export interface Dictionary {
  meta: { title: string; description: string };
  nav: {
    practice: string;
    exam: string;
    drill: string;
    browse: string;
    roadmap: string;
    resources: string;
    selfAssessment: string;
    home: string;
  };
  common: {
    correct: string;
    incorrect: string;
    answerLabel: string;
    next: string;
    previous: string;
    finish: string;
    bookmark: string;
    bookmarked: string;
    checkAnswer: string;
    submitExam: string;
    endSession: string;
    keepGoing: string;
    answered: string;
    of: string;
    question: string;
    questions: string;
    drill: string;
    practiceMode: string;
    examMode: string;
    drillMode: string;
    difficulty: string;
    domain: string;
    pattern: string;
    constraint: string;
    scenario: string;
    weight: string;
    backHome: string;
    loading: string;
    notFound: string;
    pass: string;
    fail: string;
    passThreshold: string;
    scaled: string;
    elapsed: string;
    short: string;
    of1000: string;
    correctCount: string;
    pointsShort: string;
    reported: string;
    official: string;
    minutes: string;
    hours: string;
  };
  home: {
    badge: string;
    passBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    ctaExam: string;
    ctaPractice: string;
    ctaDrill: string;
    modesTitle: string;
    practiceBlurb: string;
    practiceCta: string;
    examBlurb: string;
    examCta: string;
    drillBlurb: string;
    drillCta: string;
    recommended: string;
    statsTotal: string;
    statsDomains: string;
    statsScenarios: string;
    statsPass: string;
    domainsTitle: string;
    rulesTitle: string;
    rulesSubtitle: string;
    rulePrefix: string;
    trap: string;
    patternLabel: string;
    whyPatternTitle: string;
    whyPatternBody: string;
  };
  practice: {
    title: string;
    subtitle: string;
    filterByDomain: string;
    filterByScenario: string;
    officialOnly: string;
    matchCount: (n: number) => string;
    startCta: (n: number) => string;
  };
  exam: {
    title: string;
    subtitle: (q: number, m: number) => string;
    configTitle: string;
    officialOnlyTitle: string;
    officialOnlyBody: string;
    beforeTitle: string;
    noPauseBold: string;
    noPause: string;
    unansweredBold: string;
    unanswered: string;
    scalingBold: string;
    scaling: string;
    startCta: (m: number) => string;
    confirmSubmit: string;
    confirmEnd: string;
    confirmUnanswered: (a: number, t: number) => string;
    confirmAll: string;
    confirmAction: string;
  };
  drill: {
    title: string;
    subtitle: string;
    questionsCount: (n: number) => string;
    examPctSuffix: (pct: number) => string;
  };
  results: {
    notFound: string;
    byDomainTitle: string;
    weaknessTitle: string;
    noWeakness: string;
    weaknessSubtitle: string;
    drillThisPattern: string;
    scalingNote: string;
    scalingNoteBody: string;
    byScenario: string;
    byConstraint: string;
    notEnoughChallenges: string;
    retakeExam: string;
    drillWeakPatterns: string;
    home: string;
    domainPrefix: string;
    patternPrefix: string;
    constraintPrefix: string;
    accuracy: string;
    domainNote: (weight: number) => string;
    patternNote: string;
    challengeNote: string;
  };
  browse: {
    title: string;
    subtitle: (n: number) => string;
    byScenarioTitle: string;
    byPatternTitle: string;
    domainHeader: (n: number, title: string) => string;
  };
  roadmap: {
    title: string;
    subtitle: string;
    minimal: { duration: string; intensity: string; steps: string[] };
    safe: { duration: string; intensity: string; steps: string[] };
    confident: { duration: string; intensity: string; steps: string[] };
    beforeTitle: string;
    beforeSteps: string[];
    selfCheckCta: string;
    resourcesCta: string;
  };
  resources: {
    title: string;
    subtitle: string;
    officialTitle: string;
    cookbookTitle: string;
    cookbookSubtitle: string;
    communityTitle: string;
    warningTitle: string;
    warningBody: string;
  };
  selfAssessment: {
    title: string;
    subtitle: string;
    progress: (n: number, t: number) => string;
    questions: string[];
    fieldNote: string;
    verdicts: {
      ready: { label: string; message: string };
      close: { label: string; message: string };
      mid: { label: string; message: string };
      early: { label: string; message: string };
    };
  };
  footer: {
    builtFor: string;
    notAffiliated: string;
  };
}

const EN: Dictionary = {
  meta: {
    title: "CCA-F Mock Exam",
    description:
      "Pattern-based practice for the Claude Certified Architect – Foundations exam. 60 questions, 4 scenarios, scaled 720 to pass.",
  },
  nav: {
    practice: "Practice",
    exam: "Exam",
    drill: "Drill",
    browse: "Browse",
    roadmap: "Roadmap",
    resources: "Resources",
    selfAssessment: "Self-check",
    home: "Home",
  },
  common: {
    correct: "Correct",
    incorrect: "Incorrect",
    answerLabel: "Answer",
    next: "Next →",
    previous: "← Previous",
    finish: "Finish",
    bookmark: "Bookmark",
    bookmarked: "Bookmarked",
    checkAnswer: "Check answer",
    submitExam: "Submit exam",
    endSession: "End session",
    keepGoing: "Keep going",
    answered: "Answered",
    of: "of",
    question: "Question",
    questions: "questions",
    drill: "Drill",
    practiceMode: "Practice session",
    examMode: "Exam session",
    drillMode: "Drill session",
    difficulty: "Difficulty",
    domain: "Domain",
    pattern: "Pattern",
    constraint: "Constraint",
    scenario: "Scenario",
    weight: "Weight",
    backHome: "Back home",
    loading: "Loading…",
    notFound: "Not found",
    pass: "Pass",
    fail: "Fail",
    passThreshold: "Pass threshold",
    scaled: "scaled",
    elapsed: "elapsed",
    short: "short of passing",
    of1000: "/ 1000 (scaled)",
    correctCount: "correct",
    pointsShort: "pts",
    reported: "reported",
    official: "official",
    minutes: "min",
    hours: "h",
  },
  home: {
    badge: "v0.1 · pattern-based",
    passBadge: "720 to pass",
    heroTitle: "Mock exam for",
    heroSubtitle:
      "60 questions, 90 minutes, scaled scoring. Designed around the official guide's 5 domains and the architectural patterns top scorers report as decisive.",
    ctaExam: "Start exam (60 Q · 90 min)",
    ctaPractice: "Practice with feedback",
    ctaDrill: "Drill a pattern",
    modesTitle: "Three ways to study",
    practiceBlurb:
      "Pick scenarios, domains, or patterns. Immediate feedback per question — every distractor explained.",
    practiceCta: "Open practice",
    examBlurb:
      "Faithful simulation: 4 random scenarios × 15 Q, 90-minute timer, scaled 100–1000 result with per-domain breakdown.",
    examCta: "Take the exam",
    drillBlurb:
      "Train one pattern at a time. Pick a Playbook pattern (e.g., App-Layer Intercept) and grind every question on it.",
    drillCta: "Pick a pattern",
    recommended: "Recommended",
    statsTotal: "Total questions",
    statsDomains: "Domains covered",
    statsScenarios: "Scenarios",
    statsPass: "Pass threshold",
    domainsTitle: "Domain weights",
    rulesTitle: "The 5 golden rules",
    rulesSubtitle:
      "Scenario-agnostic patterns that decide ~80% of judgment calls.",
    rulePrefix: "Rule",
    trap: "Trap",
    patternLabel: "Pattern",
    whyPatternTitle: "Why pattern-based",
    whyPatternBody:
      "Field reports from exam takers indicate the live exam can include up to 13 scenarios — the published guide names only 6. Surface scenarios differ, but the architectural trade-offs (token bloat / latency / compliance / accuracy) repeat. Every question here is tagged with its underlying pattern so weakness analysis works across scenario variants you haven't seen yet.",
  },
  practice: {
    title: "Practice mode",
    subtitle:
      "Pick filters, then start. You'll get immediate feedback per question with every distractor explained.",
    filterByDomain: "Filter by domain",
    filterByScenario: "Filter by scenario",
    officialOnly: "Only the 12 official sample questions",
    matchCount: (n) =>
      `${n} question${n !== 1 ? "s" : ""} match your filters`,
    startCta: (n) => `Start practice (${n})`,
  },
  exam: {
    title: "Exam simulation",
    subtitle: (q, m) =>
      `Faithful re-creation of the live test format. 4 scenarios drawn at random, ${q} questions, ${m}-minute timer, scaled scoring 100–1000. Answers locked — no explanations until the final reveal.`,
    configTitle: "Configuration",
    officialOnlyTitle: "Use only the 6 official scenarios",
    officialOnlyBody:
      "Recommended for early prep. Untick to include the 7 additional scenarios reported by exam takers.",
    beforeTitle: "Before you start",
    noPauseBold: "No pause.",
    noPause:
      "The timer keeps running. Refreshing the page is fine — your progress is saved locally.",
    unansweredBold: "Unanswered = incorrect.",
    unanswered: "Faithful to the live exam. There is no penalty for guessing.",
    scalingBold: "Scaling.",
    scaling:
      "Pass threshold is 720, anchored at ~72% raw. Below 72% raw scales 100–720; above, 720–1000. Anthropic does not publish the exact formula — this is an approximation.",
    startCta: (m) => `Start the ${m}-minute exam`,
    confirmSubmit: "Submit exam?",
    confirmEnd: "End session?",
    confirmUnanswered: (a, t) =>
      `You have answered ${a} of ${t}. Unanswered questions are scored as incorrect.`,
    confirmAll: "All questions answered. Ready to see your results?",
    confirmAction: "Submit & see results",
  },
  drill: {
    title: "Drill — pattern by pattern",
    subtitle:
      "Each pattern below is what the exam actually tests under varying scenarios. Pick one, see every question we have for it. Strong weakness-prep workflow.",
    questionsCount: (n) => `${n} question${n !== 1 ? "s" : ""}`,
    examPctSuffix: (pct) => `${pct}% of exam`,
  },
  results: {
    notFound:
      "No saved result found for this session. Your history is stored locally on this device — if you cleared browser storage, results are gone.",
    byDomainTitle: "By domain (weighted)",
    weaknessTitle: "Weakness analysis",
    noWeakness:
      "No significant weak areas detected. Continue rotating through full exams to maintain coverage.",
    weaknessSubtitle:
      "Areas where your accuracy lagged. Click a pattern to drill it directly.",
    drillThisPattern: "→ Drill this pattern",
    scalingNote: "Scaling note",
    scalingNoteBody:
      "Anthropic does not publish the exact raw→scaled formula. This anchors 720 at ~72% raw with linear interpolation on both sides. Treat it as approximate.",
    byScenario: "By scenario",
    byConstraint: "By constraint",
    notEnoughChallenges:
      "Not enough constraint-tagged questions to break down.",
    retakeExam: "Retake exam",
    drillWeakPatterns: "Drill weak patterns",
    home: "Home",
    domainPrefix: "Domain · ",
    patternPrefix: "Pattern · ",
    constraintPrefix: "Constraint · ",
    accuracy: "accuracy",
    domainNote: (weight) =>
      `Below 65% on ${weight}%-weighted domain. Reviewing this area improves overall scaled score most.`,
    patternNote:
      "Pattern-specific judgment gap. Study the anti-pattern vs pattern contrast.",
    challengeNote:
      "Constraint-resolution gap. Review the Architect's Reference Matrix row for this constraint.",
  },
  browse: {
    title: "Browse the question bank",
    subtitle: (n) =>
      `Survey the full coverage. ${n} questions, indexed by pattern and scenario. Pattern cards link to drill mode.`,
    byScenarioTitle: "By scenario",
    byPatternTitle: "By pattern (by domain)",
    domainHeader: (n, title) => `Domain ${n} · ${title}`,
  },
  roadmap: {
    title: "Study roadmap",
    subtitle:
      "Three intensity levels. Pick based on your hands-on Claude experience.",
    minimal: {
      duration: "Minimal (1 week)",
      intensity: "If you already work with Agent SDK and MCP",
      steps: [
        "Memorize the Architect's Reference Matrix and the 5 golden rules",
        "Build one Agent SDK example from the Cookbook end-to-end",
        "Take the practice exam under timed conditions twice",
      ],
    },
    safe: {
      duration: "Safe (2–3 weeks)",
      intensity: "Recommended for most candidates",
      steps: [
        "Week 1: Read the exam guide + Playbook front-to-back. Map every Reddit-reported scenario to its pattern signatures.",
        "Week 2: Cookbook hands-on — multi-agent orchestration, MCP tool design, structured extraction pipeline.",
        "Week 3: Practice exams under timed conditions. Drill weak patterns daily until <50% accuracy patterns clear 70%.",
      ],
    },
    confident: {
      duration: "Confident (1 month+)",
      intensity: "If your day job isn't Claude-heavy",
      steps: [
        "Build one production-grade agent: multi-agent + MCP + hooks + structured handoff",
        "Write down every architectural decision and which pattern it maps to",
        "Take 3–5 full mock exams across all 13 scenarios with >85% raw accuracy before scheduling the real exam",
      ],
    },
    beforeTitle: "Before sitting the live exam",
    beforeSteps: [
      "✓ Reference Matrix memorized (16 pattern intersections)",
      "✓ 5 golden rules recall under 30 seconds each",
      "✓ Practice exam: scaled 720+ in two consecutive attempts",
      "✓ Quiet space, camera, mic, ID ready (proctored exam)",
      "✓ $99 paid, exam scheduled",
    ],
    selfCheckCta: "Take the readiness self-check",
    resourcesCta: "External resources",
  },
  resources: {
    title: "External resources",
    subtitle:
      "Curated by candidates who scored 985, 893, 890. Cookbook first, everything else second.",
    officialTitle: "Official Anthropic",
    cookbookTitle: "Cookbook priorities",
    cookbookSubtitle:
      "The single highest-leverage prep activity is shipping one of these Cookbook examples end-to-end. Pick by your weakest domain.",
    communityTitle: "Community",
    warningTitle: "⚠️ Reddit warning",
    warningBody:
      "Avoid third-party mock exams (skillcertpro, etc.). Field reports say they cover narrow slices and don't generalize. Anthropic's own practice exam + the patterns covered here are sufficient.",
  },
  selfAssessment: {
    title: "Readiness self-check",
    subtitle:
      "10 yes/no questions distilled from Reddit field reports. Tick what you can answer cold, without notes. This stays in your browser — no submit.",
    progress: (n, t) => `${n} / ${t} confirmed`,
    questions: [
      "I have built a multi-agent system with the Claude Agent SDK (coordinator + at least 2 subagents).",
      "I have built and registered at least one MCP server.",
      "I can explain when to split a tool into purpose-specific tools vs consolidate into a generic one.",
      "I can recite the three tool_choice options (auto / any / forced) and when each applies.",
      "I can explain why a PostToolUse hook for normalization differs from a pre-call hook for compliance.",
      "I can decide between Message Batches API and real-time Messages API given an SLA constraint.",
      "I understand the three-level CLAUDE.md hierarchy and how it relates to .claude/rules/ and .claude/skills/.",
      "I know when to use fork_session vs --resume <session-name>.",
      'I can explain "hub-and-spoke" in a coordinator-subagent architecture, including why subagent context is isolated.',
      "I can list each of the 5 domains and recall their weights (27 / 18 / 20 / 20 / 15).",
    ],
    fieldNote:
      'Field-report note: the 890-point candidate with "zero prep" had years of production experience already. Surface confidence on absorbed material is not the same as having the patterns hot in working memory.',
    verdicts: {
      ready: {
        label: "Ready to schedule",
        message: "Move to two timed practice exams. Aim for 720+ both.",
      },
      close: {
        label: "Close — drill weak patterns",
        message: "Use Drill mode on whatever you didn't check off.",
      },
      mid: {
        label: "Mid-prep",
        message: "Ship one Cookbook example end-to-end before more theory.",
      },
      early: {
        label: "Early prep",
        message:
          "Reading the exam guide and Playbook front-to-back is the next step.",
      },
    },
  },
  footer: {
    builtFor: "Pattern-based mock for",
    notAffiliated: "Not affiliated with Anthropic. Built for personal study.",
  },
};

const KO: Dictionary = {
  meta: {
    title: "CCA-F 모의시험",
    description:
      "Claude Certified Architect – Foundations 시험 대비 패턴 기반 연습. 60문제, 4 시나리오, scaled 720 합격.",
  },
  nav: {
    practice: "연습",
    exam: "시험",
    drill: "드릴",
    browse: "둘러보기",
    roadmap: "로드맵",
    resources: "자료",
    selfAssessment: "자가진단",
    home: "홈",
  },
  common: {
    correct: "정답",
    incorrect: "오답",
    answerLabel: "정답",
    next: "다음 →",
    previous: "← 이전",
    finish: "종료",
    bookmark: "북마크",
    bookmarked: "북마크됨",
    checkAnswer: "정답 확인",
    submitExam: "시험 제출",
    endSession: "세션 종료",
    keepGoing: "계속하기",
    answered: "응답",
    of: "/",
    question: "문제",
    questions: "문제",
    drill: "드릴",
    practiceMode: "연습 세션",
    examMode: "시험 세션",
    drillMode: "드릴 세션",
    difficulty: "난이도",
    domain: "도메인",
    pattern: "패턴",
    constraint: "제약",
    scenario: "시나리오",
    weight: "비중",
    backHome: "홈으로",
    loading: "불러오는 중…",
    notFound: "찾을 수 없음",
    pass: "합격",
    fail: "불합격",
    passThreshold: "합격선",
    scaled: "scaled",
    elapsed: "경과",
    short: "점 부족",
    of1000: "/ 1000 (환산)",
    correctCount: "정답",
    pointsShort: "점",
    reported: "후기",
    official: "공식",
    minutes: "분",
    hours: "시",
  },
  home: {
    badge: "v0.1 · 패턴 기반",
    passBadge: "720점 합격",
    heroTitle: "모의시험",
    heroSubtitle:
      "60문제, 90분, 환산 채점. 공식 가이드의 5개 도메인과 고득점자들이 결정적이라고 보고한 아키텍처 패턴을 중심으로 설계.",
    ctaExam: "시험 시작 (60문제 · 90분)",
    ctaPractice: "해설 보며 연습",
    ctaDrill: "패턴 드릴",
    modesTitle: "세 가지 학습 모드",
    practiceBlurb:
      "시나리오·도메인·패턴을 골라서 시작. 문제마다 즉시 해설 + 모든 오답 이유 설명.",
    practiceCta: "연습 시작",
    examBlurb:
      "실전 시뮬레이션: 4 시나리오 랜덤 × 15문제, 90분 타이머, scaled 100–1000 결과 + 도메인별 분석.",
    examCta: "시험 응시",
    drillBlurb:
      "한 번에 한 패턴 집중 훈련. Playbook 패턴 (예: App-Layer Intercept)을 골라 해당 모든 문제 풀기.",
    drillCta: "패턴 선택",
    recommended: "추천",
    statsTotal: "전체 문제 수",
    statsDomains: "도메인 (가중치 적용)",
    statsScenarios: "시나리오",
    statsPass: "합격선",
    domainsTitle: "도메인 가중치",
    rulesTitle: "5가지 황금 원칙",
    rulesSubtitle: "시나리오 불문, ~80% 판단을 결정짓는 패턴.",
    rulePrefix: "원칙",
    trap: "함정",
    patternLabel: "패턴",
    whyPatternTitle: "왜 패턴 중심인가",
    whyPatternBody:
      "실제 응시자 후기에 따르면 본시험에는 최대 13개 시나리오가 등장 — 공식 가이드는 6개만 명시. 표면적 시나리오는 달라도 아키텍처 트레이드오프 (토큰 비대화 / 지연 / 컴플라이언스 / 정확도) 는 반복됨. 이 사이트의 모든 문제는 패턴 태그를 가지므로, 가본 적 없는 시나리오 변형에서도 약점 분석이 동작함.",
  },
  practice: {
    title: "연습 모드",
    subtitle:
      "필터를 고른 뒤 시작. 문제마다 즉시 해설 + 모든 오답 이유 설명을 받음.",
    filterByDomain: "도메인 필터",
    filterByScenario: "시나리오 필터",
    officialOnly: "공식 sample 12문제만",
    matchCount: (n) => `필터에 일치하는 문제 ${n}개`,
    startCta: (n) => `연습 시작 (${n})`,
  },
  exam: {
    title: "시험 시뮬레이션",
    subtitle: (q, m) =>
      `실시험 포맷 그대로 재현. 4 시나리오 랜덤, ${q}문제, ${m}분 타이머, scaled 100–1000 채점. 답안 잠금 — 최종 채점까지 해설 없음.`,
    configTitle: "설정",
    officialOnlyTitle: "공식 6 시나리오만 사용",
    officialOnlyBody:
      "초기 학습 권장. 응시자 후기의 추가 7 시나리오까지 포함하려면 체크 해제.",
    beforeTitle: "시작 전 안내",
    noPauseBold: "일시정지 없음.",
    noPause:
      "타이머는 계속 흐름. 새로고침해도 진행상황은 로컬에 저장되어 안전.",
    unansweredBold: "미응답 = 오답.",
    unanswered: "실시험과 동일. 추측에 페널티 없음.",
    scalingBold: "환산 점수.",
    scaling:
      "합격선 720, raw ~72%에 앵커. 72% 미만은 100–720, 그 이상은 720–1000으로 환산. Anthropic 공식 공식은 비공개 — 본 환산은 근사치.",
    startCta: (m) => `${m}분 시험 시작`,
    confirmSubmit: "시험을 제출할까요?",
    confirmEnd: "세션을 종료할까요?",
    confirmUnanswered: (a, t) =>
      `${t}문제 중 ${a}개 응답했습니다. 미응답 문제는 오답 처리됩니다.`,
    confirmAll: "모든 문제 응답 완료. 결과를 볼까요?",
    confirmAction: "제출 및 결과 보기",
  },
  drill: {
    title: "드릴 — 패턴별",
    subtitle:
      "아래 각 패턴이 시나리오 변형 하에서 실제로 시험되는 것들. 하나 골라 그 패턴의 모든 문제 풀기. 약점 보강에 강력함.",
    questionsCount: (n) => `${n}문제`,
    examPctSuffix: (pct) => `시험 비중 ${pct}%`,
  },
  results: {
    notFound:
      "해당 세션의 저장 결과를 찾을 수 없습니다. 이력은 이 기기의 로컬에 저장됩니다 — 브라우저 저장소를 지웠다면 결과는 사라집니다.",
    byDomainTitle: "도메인별 (가중치 반영)",
    weaknessTitle: "약점 분석",
    noWeakness:
      "유의미한 약점 영역이 감지되지 않음. 풀 시험을 반복하면서 커버리지를 유지하세요.",
    weaknessSubtitle:
      "정답률이 낮았던 영역. 패턴 클릭 시 바로 드릴로 이동.",
    drillThisPattern: "→ 이 패턴 드릴",
    scalingNote: "환산 점수 안내",
    scalingNoteBody:
      "Anthropic은 정확한 raw→scaled 공식을 공개하지 않습니다. 본 사이트는 720을 raw ~72%에 앵커하고 양쪽으로 선형 보간합니다. 근사치로 받아주세요.",
    byScenario: "시나리오별",
    byConstraint: "제약별",
    notEnoughChallenges: "제약 태그 문제 수가 부족해 분석 불가.",
    retakeExam: "시험 다시 보기",
    drillWeakPatterns: "약점 패턴 드릴",
    home: "홈",
    domainPrefix: "도메인 · ",
    patternPrefix: "패턴 · ",
    constraintPrefix: "제약 · ",
    accuracy: "정답률",
    domainNote: (weight) =>
      `가중치 ${weight}% 도메인에서 65% 미만. 이 영역을 보강하면 환산 점수 향상에 가장 효과적.`,
    patternNote:
      "패턴 특화 판단의 공백. 안티패턴 vs 패턴 대비를 학습하세요.",
    challengeNote:
      "제약 해소 공백. Architect's Reference Matrix의 해당 제약 행을 검토하세요.",
  },
  browse: {
    title: "문제 은행 둘러보기",
    subtitle: (n) =>
      `전체 커버리지 살펴보기. ${n}문제, 패턴·시나리오로 인덱싱. 패턴 카드는 드릴로 연결.`,
    byScenarioTitle: "시나리오별",
    byPatternTitle: "패턴별 (도메인별)",
    domainHeader: (n, title) => `도메인 ${n} · ${title}`,
  },
  roadmap: {
    title: "학습 로드맵",
    subtitle:
      "세 가지 강도. 실무 Claude 경험에 맞춰 선택.",
    minimal: {
      duration: "최소 (1주)",
      intensity: "Agent SDK + MCP 실무 경험자",
      steps: [
        "Architect's Reference Matrix와 5 황금 원칙 암기",
        "Cookbook의 Agent SDK 예제 1개 end-to-end 빌드",
        "Practice exam을 시간 제한 하에 2회 응시",
      ],
    },
    safe: {
      duration: "안전 (2–3주)",
      intensity: "대부분 응시자에게 권장",
      steps: [
        "1주차: 시험 가이드 + Playbook 정독. Reddit 보고된 모든 시나리오를 패턴 시그니처에 매핑.",
        "2주차: Cookbook 실습 — 멀티에이전트 오케스트레이션, MCP tool 설계, 구조화 추출 파이프라인.",
        "3주차: 시간 제한 Practice exam. 약점 패턴을 매일 드릴, <50% 정답률 패턴이 70%를 넘을 때까지.",
      ],
    },
    confident: {
      duration: "확실 (1개월+)",
      intensity: "Claude 실무 경험이 깊지 않다면",
      steps: [
        "Production-grade agent 1개 빌드: 멀티에이전트 + MCP + hooks + 구조화 handoff",
        "모든 아키텍처 결정을 어떤 패턴에 매핑되는지 기록",
        "13 시나리오 전체에서 raw 정답률 >85%로 풀 모의시험 3–5회 통과 후 본시험 일정 잡기",
      ],
    },
    beforeTitle: "본시험 응시 직전 체크리스트",
    beforeSteps: [
      "✓ Reference Matrix 16 패턴 교차 암기",
      "✓ 5 황금 원칙 각 30초 내 회상",
      "✓ Practice exam: 연속 2회 scaled 720+",
      "✓ 조용한 공간, 카메라, 마이크, 신분증 준비 (감독 시험)",
      "✓ $99 결제 + 응시 일정 확정",
    ],
    selfCheckCta: "준비도 자가진단",
    resourcesCta: "외부 자료",
  },
  resources: {
    title: "외부 자료",
    subtitle:
      "985 / 893 / 890점 합격자들이 큐레이션. Cookbook이 최우선, 나머지는 그 다음.",
    officialTitle: "Anthropic 공식",
    cookbookTitle: "Cookbook 우선순위",
    cookbookSubtitle:
      "가장 레버리지 높은 활동은 Cookbook 예제 1개를 end-to-end 출시하는 것. 약점 도메인 기준으로 선택.",
    communityTitle: "커뮤니티",
    warningTitle: "⚠️ Reddit 경고",
    warningBody:
      "서드파티 모의시험 (skillcertpro 등) 비추천. 후기상 좁은 범위만 다루고 일반화 안 됨. Anthropic Practice exam + 본 사이트의 패턴이 충분.",
  },
  selfAssessment: {
    title: "준비도 자가진단",
    subtitle:
      "Reddit 응시자 후기에서 정제한 10문항. 메모 없이 즉답 가능한 항목만 체크. 이 페이지는 브라우저에만 저장 — 제출 없음.",
    progress: (n, t) => `${n} / ${t} 확인`,
    questions: [
      "Claude Agent SDK로 멀티에이전트 시스템(코디네이터 + 서브에이전트 2개 이상)을 빌드해본 적 있다.",
      "MCP 서버를 직접 만들고 등록해본 적 있다.",
      "Tool을 purpose-specific으로 분할할 시점 vs generic으로 합칠 시점을 설명할 수 있다.",
      "tool_choice 세 옵션 (auto / any / forced)과 각각의 사용 시점을 외울 수 있다.",
      "PostToolUse hook (정규화)과 pre-call hook (컴플라이언스)의 차이를 설명할 수 있다.",
      "Message Batches API와 real-time Messages API 중 어느 것을 쓸지 SLA 제약 기반으로 판단할 수 있다.",
      "CLAUDE.md 3단계 계층과 .claude/rules/, .claude/skills/와의 관계를 이해한다.",
      "fork_session vs --resume <session-name>의 사용 시점을 안다.",
      "코디네이터-서브에이전트 아키텍처의 'hub-and-spoke' 의미와 서브에이전트 context 격리 이유를 설명할 수 있다.",
      "5 도메인 각각의 가중치 (27 / 18 / 20 / 20 / 15)를 외울 수 있다.",
    ],
    fieldNote:
      "Reddit 후기: '준비 0인데 890점' 후보는 이미 수년의 프로덕션 경험 보유자. 흡수한 자료에 대한 표면 자신감은 패턴이 working memory에 활성화된 상태와 다름.",
    verdicts: {
      ready: {
        label: "응시 일정 잡기 가능",
        message: "시간 제한 Practice exam 2회로 넘어가세요. 둘 다 720+ 목표.",
      },
      close: {
        label: "근접 — 약점 패턴 드릴",
        message: "체크 안 된 항목들을 Drill 모드로 보강.",
      },
      mid: {
        label: "중기 준비",
        message: "이론보다 Cookbook 예제 1개를 end-to-end로 빌드.",
      },
      early: {
        label: "초기 준비",
        message: "시험 가이드와 Playbook 정독이 다음 단계.",
      },
    },
  },
  footer: {
    builtFor: "패턴 기반 모의시험 —",
    notAffiliated: "Anthropic과 무관. 개인 학습용.",
  },
};

export const DICTIONARIES: Record<Locale, Dictionary> = {
  en: EN,
  ko: KO,
};

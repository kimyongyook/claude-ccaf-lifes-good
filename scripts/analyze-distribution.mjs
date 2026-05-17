import { ALL_QUESTIONS } from "../lib/data/questions/index.ts";
import { DOMAINS } from "../lib/data/domains.ts";
import { PATTERNS } from "../lib/data/patterns.ts";
import { CHALLENGES } from "../lib/data/challenges.ts";
import { SCENARIOS } from "../lib/data/scenarios.ts";

const byDomain = {};
const byPattern = {};
const byChallenge = {};
const byScenario = {};
const byDifficulty = { 1: 0, 2: 0, 3: 0 };

for (const q of ALL_QUESTIONS) {
  byDomain[q.domain] = (byDomain[q.domain] ?? 0) + 1;
  byScenario[q.scenario] = (byScenario[q.scenario] ?? 0) + 1;
  byDifficulty[q.difficulty]++;
  if (q.challenge)
    byChallenge[q.challenge] = (byChallenge[q.challenge] ?? 0) + 1;
  for (const p of q.patterns) byPattern[p] = (byPattern[p] ?? 0) + 1;
}

console.log("TOTAL", ALL_QUESTIONS.length);
console.log("\n=== Domain (weight%) ===");
for (const d of DOMAINS) {
  const expected = Math.round(ALL_QUESTIONS.length * d.weight);
  const actual = byDomain[d.id] ?? 0;
  const delta = actual - expected;
  console.log(
    `  D${d.number} (${Math.round(d.weight * 100)}%) ${d.shortTitle.padEnd(30)}  ${String(actual).padStart(3)} (expected ~${expected}, ${delta >= 0 ? "+" : ""}${delta})`,
  );
}

console.log("\n=== Difficulty ===");
for (const [k, v] of Object.entries(byDifficulty))
  console.log(`  diff=${k}: ${v}`);

console.log("\n=== Challenge ===");
for (const c of CHALLENGES)
  console.log(`  ${c.id.padEnd(20)}: ${byChallenge[c.id] ?? 0}`);

console.log("\n=== Scenario ===");
for (const s of SCENARIOS)
  console.log(
    `  ${s.isOfficial ? "[O]" : "[+]"} ${s.id.padEnd(34)}: ${byScenario[s.id] ?? 0}`,
  );

console.log("\n=== Patterns with <2 questions ===");
const sparse = PATTERNS.filter((p) => (byPattern[p.id] ?? 0) < 2);
for (const p of sparse) {
  const d = DOMAINS.find((dd) => dd.id === p.domain);
  console.log(
    `  [${byPattern[p.id] ?? 0}] ${p.id.padEnd(40)} (D${d?.number}, ${p.title.slice(0, 40)})`,
  );
}
console.log(`\nSparse pattern count: ${sparse.length} / ${PATTERNS.length}`);

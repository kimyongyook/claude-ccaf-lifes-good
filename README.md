# Claude CCA-F Mock Exam

Pattern-based practice site for the **Claude Certified Architect – Foundations (CCA-F)** certification.

> 60 questions · 90 minutes · 4 scenarios random · scaled 100–1000 · passing 720

Built because the certification costs $99 per attempt and is valid for only 6 months — a stable 720+ on a faithful mock is the prerequisite for showing up.

---

## Why pattern-based

Field reports from exam takers indicate the live exam can include up to **13 scenarios**, while the published guide names only **6**. The surface scenarios vary, but the architectural trade-offs — **token bloat / latency / compliance / accuracy** — repeat.

Every question in this bank is tagged with:

- **Domain** (1 of 5, weighted 27/18/20/20/15)
- **Scenario** (1 of 13, official + reported)
- **Pattern** (one of ~50 from the Exam Guide task statements + the Architect's Playbook)
- **Constraint** (token-bloat / latency / compliance / accuracy / cost)
- **Golden rule** (when applicable — 1 of 5)

The results page surfaces weakness across all five axes so you can drill by underlying pattern, not by accident of scenario sampling.

---

## Modes

| Mode | What it does |
|------|--------------|
| **Practice** | Pick scenarios/domains. Submit each answer for immediate feedback with every distractor explained. |
| **Exam** | Faithful simulation: 4 random scenarios × 15 Q, 90-minute timer, scaled-score reveal at the end only. |
| **Drill** | Pick a single pattern (e.g., *App-Layer Intercept*). Grind every question we have for it. |

Plus supporting pages: `/browse`, `/roadmap`, `/resources`, `/self-assessment`.

---

## Stack

- **Next.js 16** (App Router, Turbopack production builds)
- **React 19**
- **TypeScript** (strict)
- **Tailwind CSS v4** (CSS-first config)
- **shadcn/ui** (Base UI primitives, `base-nova` preset)
- **next-themes** for dark/light mode toggle
- **Custom i18n** (Context + dictionaries; EN / KO toggle)
- **localStorage** for sessions, history, bookmarks — no backend, no database, no API keys
- HTTP security headers (CSP, HSTS, X-Frame-Options, Permissions-Policy, etc.) via `next.config.ts`
- Deployed to **Vercel** free tier

---

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
```

Requires Node 20+ (developed against Node 26).

---

## Project structure

```
cca-mock-exam/
├── app/
│   ├── page.tsx                  # Home (mode selector + golden rules)
│   ├── practice/{page,run/page}.tsx
│   ├── exam/{page,run/page}.tsx
│   ├── drill/{page,[patternId]/page}.tsx
│   ├── results/[id]/page.tsx     # 5-axis weakness breakdown
│   ├── browse/page.tsx           # Pattern bank index
│   ├── roadmap/page.tsx          # 1w / 2-3w / 1m+ study plans
│   ├── resources/page.tsx        # Cookbook + community links
│   └── self-assessment/page.tsx  # 10-question readiness check
├── components/
│   ├── exam/                     # QuestionCard, Timer, SessionRunner, etc.
│   ├── ui/                       # shadcn primitives
│   └── site-header.tsx
├── lib/
│   ├── data/
│   │   ├── domains.ts            # 5 exam domains + weights
│   │   ├── playbook-domains.ts   # 4 Playbook architectural domains
│   │   ├── scenarios.ts          # 13 scenarios (6 official + 7 reported)
│   │   ├── patterns.ts           # ~50 architectural patterns
│   │   ├── challenges.ts         # 4 constraints + cost
│   │   ├── golden-rules.ts       # 5 golden rules
│   │   ├── task-statements.ts    # 30 task statements
│   │   └── questions/
│   │       ├── 00-official-samples.ts   # 12 official sample Qs
│   │       └── (more files per scenario)
│   ├── exam-builder.ts           # session construction
│   ├── scoring.ts                # anchored piecewise scaled scoring
│   ├── storage.ts                # localStorage helpers
│   └── format.ts                 # mm:ss, percent helpers
└── types.ts                      # all shared types
```

---

## Scaled scoring approximation

Anthropic does not publish the exact raw→scaled formula. This site uses an anchored piecewise linear interpolation:

- `0% – 72% raw → 100 – 720 scaled` (failing)
- `72% – 100% raw → 720 – 1000 scaled` (passing)

Treat results as approximate. Match real practice exam results when available to calibrate.

---

## Source attribution

The question content draws from two sources, **explicitly credited**:

1. **CCA-F Exam Guide** (Anthropic, v0.1, Feb 2025) — domain weights, task statements, 12 sample questions with rationales. The PDF is marked *Confidential — Need to Know* and is NOT redistributed by this repository. Only the publicly described format and the 12 published sample questions (which appear in candidate-shared materials) are encoded here.

2. **The Architect's Playbook** by u/zintaen (985-point scorer, Reddit) — architectural patterns, the Reference Matrix, and the 5 golden rules.

Additional 7 scenarios beyond the official 6 are drawn from candidate field reports on r/ClaudeAI, r/claudeskills, and r/Anthropic.

This is a **personal study tool**. Not affiliated with, endorsed by, or representing Anthropic.

---

## Security & DDoS

See [`SECURITY.md`](./SECURITY.md) for the full posture document, including:

- HTTP security headers (CSP, HSTS, X-Frame-Options, Permissions-Policy, COOP/CORP)
- `npm audit` → 0 vulnerabilities (postcss XSS patched via `overrides`)
- DDoS mitigation inherited from Vercel's edge (rate limiting, attack mode escalation path)
- No backend, no auth, no shared state → narrow attack surface
- Login intentionally deferred — see SECURITY.md for the reasoning

If forking: confirm `.gitignore` covers `.env*`, `.next`, `node_modules`, `.vercel`, `*.pem`.

---

## License & use

Personal/educational use only. **No commercial use, no ad placement, no resale.** If you fork to study with your team, keep this attribution intact.

If Anthropic requests the takedown of a specific question, it will be removed.

---

## Deployment

This repository auto-deploys to Vercel on every push to `main`. The production URL is set in the Vercel project settings.

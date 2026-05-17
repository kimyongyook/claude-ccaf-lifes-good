import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { DOMAINS } from "@/lib/data/domains";
import { GOLDEN_RULES } from "@/lib/data/golden-rules";
import { ALL_QUESTIONS } from "@/lib/data/questions";
import { OFFICIAL_SCENARIOS, ADDITIONAL_SCENARIOS } from "@/lib/data/scenarios";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-12">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="space-y-4 max-w-3xl">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="font-mono text-[10px]">
            v0.1 · pattern-based
          </Badge>
          <Badge variant="secondary" className="text-[10px]">
            720 to pass
          </Badge>
        </div>
        <h1 className="text-4xl font-semibold tracking-tight text-balance">
          Mock exam for{" "}
          <span className="font-mono text-3xl">
            Claude Certified Architect – Foundations
          </span>
        </h1>
        <p className="text-muted-foreground text-lg">
          60 questions, 90 minutes, scaled scoring. Designed around the official
          guide&apos;s 5 domains and the architectural patterns top scorers
          report as decisive.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/exam" className={buttonVariants({ size: "lg" })}>
            Start exam (60 Q · 90 min)
          </Link>
          <Link
            href="/practice"
            className={buttonVariants({ size: "lg", variant: "outline" })}
          >
            Practice with feedback
          </Link>
          <Link
            href="/drill"
            className={buttonVariants({ size: "lg", variant: "ghost" })}
          >
            Drill a pattern
          </Link>
        </div>
      </section>

      <Separator />

      <section>
        <h2 className="text-xl font-semibold mb-4">Three ways to study</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <ModeCard
            title="Practice"
            href="/practice"
            blurb="Pick scenarios, domains, or patterns. Immediate feedback per question — every distractor explained."
            cta="Open practice"
          />
          <ModeCard
            title="Exam"
            href="/exam"
            blurb="Faithful simulation: 4 random scenarios × 15 Q, 90-minute timer, scaled 100–1000 result with per-domain breakdown."
            cta="Take the exam"
            featured
          />
          <ModeCard
            title="Drill"
            href="/drill"
            blurb="Train one pattern at a time. Pick a Playbook pattern (e.g., App-Layer Intercept) and grind every question on it."
            cta="Pick a pattern"
          />
        </div>
      </section>

      <section>
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard label="Total questions" value={String(ALL_QUESTIONS.length)} />
          <StatCard label="Domains covered" value="5 (weighted)" />
          <StatCard
            label="Scenarios"
            value={`${OFFICIAL_SCENARIOS.length} official + ${ADDITIONAL_SCENARIOS.length} reported`}
          />
          <StatCard label="Pass threshold" value="720 / 1000" />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Domain weights</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {DOMAINS.map((d) => (
            <Card key={d.id} className="overflow-hidden">
              <CardHeader className="pb-2">
                <div className="text-xs text-muted-foreground font-mono">
                  Domain {d.number} · {Math.round(d.weight * 100)}%
                </div>
                <CardTitle className="text-sm leading-snug">
                  {d.shortTitle}
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-4">
                <p className="text-xs text-muted-foreground line-clamp-3">
                  {d.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-1">The 5 golden rules</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Scenario-agnostic patterns that decide ~80% of judgment calls.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {GOLDEN_RULES.map((r) => (
            <Card key={r.id} className="border-l-4 border-l-foreground/70">
              <CardHeader className="pb-2">
                <div className="text-xs font-mono text-muted-foreground">
                  Rule {r.number}
                </div>
                <CardTitle className="text-base">{r.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-1">
                <p>
                  <span className="font-medium text-foreground">Trap: </span>
                  {r.antiPattern}
                </p>
                <p>
                  <span className="font-medium text-foreground">Pattern: </span>
                  {r.pattern}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="rounded-lg border bg-muted/30 p-6">
        <h3 className="text-sm font-semibold mb-2">Why pattern-based</h3>
        <p className="text-sm text-muted-foreground">
          Field reports from exam takers indicate the live exam can include up
          to 13 scenarios — the published guide names only 6. Surface scenarios
          differ, but the architectural trade-offs (token bloat / latency /
          compliance / accuracy) repeat. Every question here is tagged with its
          underlying pattern so weakness analysis works across scenario
          variants you haven&apos;t seen yet.
        </p>
      </section>
    </div>
  );
}

function ModeCard({
  title,
  href,
  blurb,
  cta,
  featured,
}: {
  title: string;
  href: string;
  blurb: string;
  cta: string;
  featured?: boolean;
}) {
  return (
    <Card className={featured ? "border-foreground/40 ring-1 ring-foreground/10" : ""}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {title}
          {featured && (
            <Badge variant="default" className="text-[10px]">
              Recommended
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{blurb}</p>
        <Link
          href={href}
          className={buttonVariants({
            variant: featured ? "default" : "outline",
            className: "w-full",
          })}
        >
          {cta}
        </Link>
      </CardContent>
    </Card>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <CardContent className="py-4">
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-xl font-semibold mt-1">{value}</div>
      </CardContent>
    </Card>
  );
}

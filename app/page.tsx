"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { DOMAINS } from "@/lib/data/domains";
import { GOLDEN_RULES } from "@/lib/data/golden-rules";
import { ALL_QUESTIONS } from "@/lib/data/questions";
import { OFFICIAL_SCENARIOS, ADDITIONAL_SCENARIOS } from "@/lib/data/scenarios";
import { useLocale } from "@/lib/i18n/context";

export default function HomePage() {
  const { t } = useLocale();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-12">
      <section className="space-y-4 max-w-3xl">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="font-mono text-[10px]">
            {t.home.badge}
          </Badge>
          <Badge variant="secondary" className="text-[10px]">
            {t.home.passBadge}
          </Badge>
        </div>
        <h1 className="text-4xl font-semibold tracking-tight text-balance">
          {t.home.heroTitle}{" "}
          <span className="font-mono text-3xl">
            Claude Certified Architect – Foundations
          </span>
        </h1>
        <p className="text-muted-foreground text-lg">{t.home.heroSubtitle}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/exam" className={buttonVariants({ size: "lg" })}>
            {t.home.ctaExam}
          </Link>
          <Link
            href="/practice"
            className={buttonVariants({ size: "lg", variant: "outline" })}
          >
            {t.home.ctaPractice}
          </Link>
          <Link
            href="/drill"
            className={buttonVariants({ size: "lg", variant: "ghost" })}
          >
            {t.home.ctaDrill}
          </Link>
        </div>
      </section>

      <Separator />

      <section>
        <h2 className="text-xl font-semibold mb-4">{t.home.modesTitle}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <ModeCard
            title={t.nav.practice}
            href="/practice"
            blurb={t.home.practiceBlurb}
            cta={t.home.practiceCta}
          />
          <ModeCard
            title={t.nav.exam}
            href="/exam"
            blurb={t.home.examBlurb}
            cta={t.home.examCta}
            recommendedLabel={t.home.recommended}
            featured
          />
          <ModeCard
            title={t.nav.drill}
            href="/drill"
            blurb={t.home.drillBlurb}
            cta={t.home.drillCta}
          />
        </div>
      </section>

      <section>
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard
            label={t.home.statsTotal}
            value={String(ALL_QUESTIONS.length)}
          />
          <StatCard label={t.home.statsDomains} value="5" />
          <StatCard
            label={t.home.statsScenarios}
            value={`${OFFICIAL_SCENARIOS.length} ${t.common.official} + ${ADDITIONAL_SCENARIOS.length} ${t.common.reported}`}
          />
          <StatCard label={t.home.statsPass} value="720 / 1000" />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">{t.home.domainsTitle}</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {DOMAINS.map((d) => (
            <Card key={d.id} className="overflow-hidden">
              <CardHeader className="pb-2">
                <div className="text-xs text-muted-foreground font-mono">
                  {t.common.domain} {d.number} · {Math.round(d.weight * 100)}%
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
        <h2 className="text-xl font-semibold mb-1">{t.home.rulesTitle}</h2>
        <p className="text-sm text-muted-foreground mb-4">
          {t.home.rulesSubtitle}
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {GOLDEN_RULES.map((r) => (
            <Card key={r.id} className="border-l-4 border-l-foreground/70">
              <CardHeader className="pb-2">
                <div className="text-xs font-mono text-muted-foreground">
                  {t.home.rulePrefix} {r.number}
                </div>
                <CardTitle className="text-base">{r.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-1">
                <p>
                  <span className="font-medium text-foreground">
                    {t.home.trap}:{" "}
                  </span>
                  {r.antiPattern}
                </p>
                <p>
                  <span className="font-medium text-foreground">
                    {t.home.patternLabel}:{" "}
                  </span>
                  {r.pattern}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="rounded-lg border bg-muted/30 p-6">
        <h3 className="text-sm font-semibold mb-2">
          {t.home.whyPatternTitle}
        </h3>
        <p className="text-sm text-muted-foreground">{t.home.whyPatternBody}</p>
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
  recommendedLabel,
}: {
  title: string;
  href: string;
  blurb: string;
  cta: string;
  featured?: boolean;
  recommendedLabel?: string;
}) {
  return (
    <Card
      className={
        featured ? "border-foreground/40 ring-1 ring-foreground/10" : ""
      }
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {title}
          {featured && recommendedLabel && (
            <Badge variant="default" className="text-[10px]">
              {recommendedLabel}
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

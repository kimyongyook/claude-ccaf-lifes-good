"use client";

import Link from "next/link";
import { useEffect, useState, use } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { DOMAIN_BY_ID } from "@/lib/data/domains";
import { SCENARIO_BY_ID } from "@/lib/data/scenarios";
import { PATTERN_BY_ID } from "@/lib/data/patterns";
import { CHALLENGE_BY_ID } from "@/lib/data/challenges";
import { loadHistory } from "@/lib/storage";
import { PASSING_SCALED } from "@/lib/scoring";
import { formatHhMmSs, percentage } from "@/lib/format";
import { useLocale } from "@/lib/i18n/context";
import type { ExamResult } from "@/types";

export default function ResultsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { t } = useLocale();
  const [result, setResult] = useState<ExamResult | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const all = loadHistory();
    const found = all.find((r) => r.sessionId === id);
    if (!found) setNotFound(true);
    else setResult(found);
  }, [id]);

  if (notFound) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center space-y-4">
        <p className="text-sm text-muted-foreground">{t.results.notFound}</p>
        <Link href="/" className={buttonVariants()}>
          {t.common.backHome}
        </Link>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center text-sm text-muted-foreground">
        {t.common.loading}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-10">
      <ScoreHeader result={result} />
      <DomainBreakdown result={result} />
      <Weaknesses result={result} />
      <SecondaryBreakdowns result={result} />
      <ActionFooter />
    </div>
  );
}

function ScoreHeader({ result }: { result: ExamResult }) {
  const { t } = useLocale();
  const pass = result.passed;
  const scaledColor = pass
    ? "text-green-700 dark:text-green-400"
    : "text-destructive";
  const deficit = pass ? 0 : PASSING_SCALED - result.scaledScore;

  return (
    <section className="grid gap-6 md:grid-cols-3 items-center">
      <div className="md:col-span-2 space-y-2">
        <div className="flex items-center gap-2">
          <Badge variant={pass ? "default" : "destructive"}>
            {pass ? t.common.pass : t.common.fail}
          </Badge>
          <Badge variant="outline" className="font-mono text-[10px]">
            {t.common.passThreshold}: {PASSING_SCALED}
          </Badge>
        </div>
        <div className="flex items-baseline gap-3">
          <div className={`text-6xl font-semibold tabular-nums ${scaledColor}`}>
            {result.scaledScore}
          </div>
          <div className="text-muted-foreground text-sm">{t.common.of1000}</div>
        </div>
        <p className="text-sm text-muted-foreground">
          {result.rawCorrect} / {result.rawTotal} {t.common.correctCount} (
          {percentage(result.rawPercent, 1)}) ·{" "}
          {formatHhMmSs(result.durationMs)} {t.common.elapsed}
          {!pass && (
            <>
              {" "}
              ·{" "}
              <span className="text-foreground">
                {deficit} {t.common.pointsShort}
              </span>{" "}
              {t.common.short}
            </>
          )}
        </p>
      </div>
      <Card className="md:col-span-1 border-foreground/15">
        <CardContent className="py-4 space-y-2">
          <div className="text-xs text-muted-foreground">
            {t.results.scalingNote}
          </div>
          <p className="text-xs">{t.results.scalingNoteBody}</p>
        </CardContent>
      </Card>
    </section>
  );
}

function DomainBreakdown({ result }: { result: ExamResult }) {
  const { t } = useLocale();
  return (
    <section>
      <h2 className="text-lg font-semibold mb-4">{t.results.byDomainTitle}</h2>
      <div className="space-y-3">
        {result.perDomain.map((d) => {
          const domain = DOMAIN_BY_ID[d.domain];
          const accPct = d.total === 0 ? 0 : d.accuracy * 100;
          return (
            <div key={d.domain} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="font-medium">
                    {t.common.domain} {domain.number} · {domain.shortTitle}
                  </span>
                  <Badge variant="outline" className="font-mono text-[10px]">
                    {Math.round(domain.weight * 100)}%
                  </Badge>
                </div>
                <span className="text-muted-foreground tabular-nums">
                  {d.correct}/{d.total} ({percentage(d.accuracy)})
                </span>
              </div>
              <Progress value={accPct} className="h-1.5" />
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Weaknesses({ result }: { result: ExamResult }) {
  const { t } = useLocale();
  if (result.weaknesses.length === 0) {
    return (
      <section>
        <h2 className="text-lg font-semibold mb-2">{t.results.weaknessTitle}</h2>
        <Card>
          <CardContent className="py-6 text-sm text-muted-foreground">
            {t.results.noWeakness}
          </CardContent>
        </Card>
      </section>
    );
  }
  return (
    <section>
      <h2 className="text-lg font-semibold mb-2">{t.results.weaknessTitle}</h2>
      <p className="text-sm text-muted-foreground mb-4">
        {t.results.weaknessSubtitle}
      </p>
      <div className="grid gap-3 md:grid-cols-2">
        {result.weaknesses.map((w) => {
          const label =
            w.type === "domain"
              ? `${t.results.domainPrefix}${DOMAIN_BY_ID[w.id as keyof typeof DOMAIN_BY_ID]?.shortTitle ?? w.id}`
              : w.type === "pattern"
                ? `${t.results.patternPrefix}${PATTERN_BY_ID[w.id as keyof typeof PATTERN_BY_ID]?.title ?? w.id}`
                : `${t.results.constraintPrefix}${CHALLENGE_BY_ID[w.id as keyof typeof CHALLENGE_BY_ID]?.title ?? w.id}`;
          const href = w.type === "pattern" ? `/drill/${w.id}` : undefined;
          const noteText =
            w.type === "domain"
              ? t.results.domainNote(
                  Math.round(
                    (DOMAIN_BY_ID[w.id as keyof typeof DOMAIN_BY_ID]?.weight ??
                      0) * 100,
                  ),
                )
              : w.type === "pattern"
                ? t.results.patternNote
                : t.results.challengeNote;
          const inner = (
            <Card className="h-full border-destructive/30 bg-destructive/5">
              <CardHeader className="pb-2">
                <div className="text-[10px] uppercase font-semibold text-destructive">
                  {percentage(w.accuracy)} {t.results.accuracy}
                </div>
                <CardTitle className="text-sm">{label}</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground pb-4">
                {noteText}
                {href && (
                  <div className="mt-2 text-[11px] text-foreground/70">
                    {t.results.drillThisPattern}
                  </div>
                )}
              </CardContent>
            </Card>
          );
          return href ? (
            <Link key={`${w.type}-${w.id}`} href={href}>
              {inner}
            </Link>
          ) : (
            <div key={`${w.type}-${w.id}`}>{inner}</div>
          );
        })}
      </div>
    </section>
  );
}

function SecondaryBreakdowns({ result }: { result: ExamResult }) {
  const { t } = useLocale();
  return (
    <section className="grid gap-6 md:grid-cols-2">
      <div>
        <h3 className="text-base font-semibold mb-3">{t.results.byScenario}</h3>
        <div className="space-y-2">
          {result.perScenario.map((s) => (
            <div
              key={s.scenario}
              className="flex items-center justify-between text-sm"
            >
              <span>{SCENARIO_BY_ID[s.scenario]?.title ?? s.scenario}</span>
              <span className="text-muted-foreground font-mono tabular-nums">
                {s.correct}/{s.total} · {percentage(s.accuracy)}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-base font-semibold mb-3">
          {t.results.byConstraint}
        </h3>
        {result.perChallenge.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            {t.results.notEnoughChallenges}
          </p>
        ) : (
          <div className="space-y-2">
            {result.perChallenge.map((c) => (
              <div
                key={c.challenge}
                className="flex items-center justify-between text-sm"
              >
                <span>{CHALLENGE_BY_ID[c.challenge].title}</span>
                <span className="text-muted-foreground font-mono tabular-nums">
                  {c.correct}/{c.total} · {percentage(c.accuracy)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ActionFooter() {
  const { t } = useLocale();
  return (
    <>
      <Separator />
      <section className="flex flex-wrap gap-3">
        <Link href="/exam" className={buttonVariants()}>
          {t.results.retakeExam}
        </Link>
        <Link
          href="/drill"
          className={buttonVariants({ variant: "outline" })}
        >
          {t.results.drillWeakPatterns}
        </Link>
        <Link href="/" className={buttonVariants({ variant: "ghost" })}>
          {t.results.home}
        </Link>
      </section>
    </>
  );
}

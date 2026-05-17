"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DOMAINS } from "@/lib/data/domains";
import { PATTERNS_BY_DOMAIN } from "@/lib/data/patterns";
import { CHALLENGE_BY_ID } from "@/lib/data/challenges";
import { QUESTIONS_BY_PATTERN } from "@/lib/data/questions";
import { useLocale } from "@/lib/i18n/context";

export default function DrillIndexPage() {
  const { t } = useLocale();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-10">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">{t.drill.title}</h1>
        <p className="text-muted-foreground">{t.drill.subtitle}</p>
      </div>

      {DOMAINS.map((d) => {
        const patterns = PATTERNS_BY_DOMAIN[d.id] ?? [];
        return (
          <section key={d.id}>
            <div className="flex items-baseline justify-between mb-3">
              <h2 className="text-lg font-semibold">
                {t.common.domain} {d.number} · {d.shortTitle}
              </h2>
              <Badge variant="outline" className="font-mono">
                {t.drill.examPctSuffix(Math.round(d.weight * 100))}
              </Badge>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {patterns.map((p) => {
                const qCount = (QUESTIONS_BY_PATTERN[p.id] ?? []).length;
                const disabled = qCount === 0;
                const inner = (
                  <Card
                    className={`h-full transition-colors ${
                      disabled
                        ? "opacity-60"
                        : "hover:bg-muted/30 hover:border-foreground/30"
                    }`}
                  >
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm leading-snug">
                        {p.title}
                      </CardTitle>
                      <div className="flex flex-wrap gap-1 pt-1">
                        {p.challenge && (
                          <Badge variant="secondary" className="text-[10px]">
                            {CHALLENGE_BY_ID[p.challenge].title}
                          </Badge>
                        )}
                        <Badge variant="outline" className="text-[10px]">
                          {t.drill.questionsCount(qCount)}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="text-xs text-muted-foreground space-y-1.5 pb-4">
                      <p>
                        <span className="font-medium text-foreground/80">
                          {t.home.trap}:{" "}
                        </span>
                        <span className="line-clamp-2">{p.antiPattern}</span>
                      </p>
                      <p>
                        <span className="font-medium text-foreground/80">
                          {t.home.patternLabel}:{" "}
                        </span>
                        <span className="line-clamp-2">{p.pattern}</span>
                      </p>
                    </CardContent>
                  </Card>
                );
                return disabled ? (
                  <div key={p.id}>{inner}</div>
                ) : (
                  <Link key={p.id} href={`/drill/${p.id}`}>
                    {inner}
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

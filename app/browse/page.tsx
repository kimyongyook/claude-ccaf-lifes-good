"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { DOMAINS } from "@/lib/data/domains";
import { PATTERNS_BY_DOMAIN } from "@/lib/data/patterns";
import { CHALLENGE_BY_ID } from "@/lib/data/challenges";
import { SCENARIOS } from "@/lib/data/scenarios";
import {
  ALL_QUESTIONS,
  QUESTIONS_BY_PATTERN,
  QUESTIONS_BY_SCENARIO,
} from "@/lib/data/questions";
import { useLocale } from "@/lib/i18n/context";

export default function BrowsePage() {
  const { t } = useLocale();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-12">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">{t.browse.title}</h1>
        <p className="text-muted-foreground">
          {t.browse.subtitle(ALL_QUESTIONS.length)}
        </p>
      </header>

      <section>
        <h2 className="text-lg font-semibold mb-3">
          {t.browse.byScenarioTitle}
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {SCENARIOS.map((s) => {
            const qs = QUESTIONS_BY_SCENARIO[s.id] ?? [];
            return (
              <Card key={s.id} className="overflow-hidden">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    {s.title}
                    {!s.isOfficial && (
                      <Badge variant="outline" className="text-[10px]">
                        {t.common.reported}
                      </Badge>
                    )}
                    <Badge variant="secondary" className="text-[10px]">
                      {qs.length} Q
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground line-clamp-3 pb-4">
                  {s.description}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <Separator />

      <section className="space-y-8">
        <h2 className="text-lg font-semibold">{t.browse.byPatternTitle}</h2>
        {DOMAINS.map((d) => {
          const patterns = PATTERNS_BY_DOMAIN[d.id] ?? [];
          return (
            <div key={d.id}>
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                {t.browse.domainHeader(d.number, d.shortTitle)}
                <Badge variant="outline" className="font-mono text-[10px]">
                  {Math.round(d.weight * 100)}%
                </Badge>
              </h3>
              <div className="grid gap-2 md:grid-cols-2">
                {patterns.map((p) => {
                  const qCount = (QUESTIONS_BY_PATTERN[p.id] ?? []).length;
                  return (
                    <Link
                      key={p.id}
                      href={qCount > 0 ? `/drill/${p.id}` : "#"}
                      aria-disabled={qCount === 0}
                      className={
                        qCount === 0 ? "pointer-events-none opacity-50" : ""
                      }
                    >
                      <Card className="hover:bg-muted/30 transition-colors">
                        <CardContent className="py-3 flex items-start justify-between gap-2">
                          <div className="space-y-1 flex-1">
                            <div className="text-sm font-medium leading-snug">
                              {p.title}
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {p.challenge && (
                                <Badge
                                  variant="secondary"
                                  className="text-[10px]"
                                >
                                  {CHALLENGE_BY_ID[p.challenge].title}
                                </Badge>
                              )}
                            </div>
                          </div>
                          <Badge variant="outline" className="text-[10px]">
                            {qCount} Q
                          </Badge>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}

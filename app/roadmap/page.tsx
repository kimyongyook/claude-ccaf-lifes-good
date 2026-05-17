"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLocale } from "@/lib/i18n/context";

export default function RoadmapPage() {
  const { t } = useLocale();
  const items = [t.roadmap.minimal, t.roadmap.safe, t.roadmap.confident];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">{t.roadmap.title}</h1>
        <p className="text-muted-foreground">{t.roadmap.subtitle}</p>
      </header>

      <div className="space-y-4">
        {items.map((r) => (
          <Card key={r.duration} className="border-l-4 border-l-foreground/40">
            <CardHeader>
              <CardTitle className="flex items-baseline gap-3 text-base">
                <span>{r.duration}</span>
                <Badge variant="outline">{r.intensity}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {r.steps.map((step, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-sm text-muted-foreground"
                  >
                    <span className="font-mono text-foreground/60 text-xs mt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="rounded-lg border bg-muted/30 p-6 space-y-3">
        <h2 className="text-sm font-semibold">{t.roadmap.beforeTitle}</h2>
        <ul className="space-y-1 text-sm text-muted-foreground">
          {t.roadmap.beforeSteps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </section>

      <div className="flex gap-3">
        <Link href="/self-assessment" className={buttonVariants()}>
          {t.roadmap.selfCheckCta}
        </Link>
        <Link
          href="/resources"
          className={buttonVariants({ variant: "outline" })}
        >
          {t.roadmap.resourcesCta}
        </Link>
      </div>
    </div>
  );
}

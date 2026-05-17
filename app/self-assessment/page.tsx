"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useLocale } from "@/lib/i18n/context";

export default function SelfAssessmentPage() {
  const { t } = useLocale();
  const QUESTIONS = t.selfAssessment.questions;
  const [checked, setChecked] = useState<boolean[]>(
    new Array(QUESTIONS.length).fill(false),
  );

  const count = checked.filter(Boolean).length;
  const pct = (count / QUESTIONS.length) * 100;
  const verdict = verdictFor(count, t.selfAssessment.verdicts);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">{t.selfAssessment.title}</h1>
        <p className="text-muted-foreground">{t.selfAssessment.subtitle}</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            {t.selfAssessment.progress(count, QUESTIONS.length)}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Progress value={pct} className="h-1.5" />
          <div className="flex items-center justify-between text-sm">
            <Badge variant={verdict.tone}>{verdict.label}</Badge>
            <span className="text-muted-foreground">{verdict.message}</span>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-2">
        {QUESTIONS.map((q, i) => (
          <Label
            key={i}
            className="flex items-start gap-3 rounded-md border p-3 cursor-pointer hover:bg-muted/30"
          >
            <Checkbox
              checked={checked[i]}
              onCheckedChange={(v) => {
                setChecked((prev) => {
                  const next = [...prev];
                  next[i] = !!v;
                  return next;
                });
              }}
              className="mt-0.5"
            />
            <span className="text-sm leading-snug">
              <span className="font-mono text-[11px] text-muted-foreground mr-2">
                {String(i + 1).padStart(2, "0")}
              </span>
              {q}
            </span>
          </Label>
        ))}
      </div>

      <section className="rounded-lg border bg-muted/30 p-5 text-sm text-muted-foreground">
        {t.selfAssessment.fieldNote}
      </section>
    </div>
  );
}

interface Verdicts {
  ready: { label: string; message: string };
  close: { label: string; message: string };
  mid: { label: string; message: string };
  early: { label: string; message: string };
}

function verdictFor(
  count: number,
  verdicts: Verdicts,
): {
  label: string;
  tone: "default" | "secondary" | "destructive" | "outline";
  message: string;
} {
  if (count >= 9)
    return { ...verdicts.ready, tone: "default" };
  if (count >= 7)
    return { ...verdicts.close, tone: "secondary" };
  if (count >= 4)
    return { ...verdicts.mid, tone: "secondary" };
  return { ...verdicts.early, tone: "outline" };
}

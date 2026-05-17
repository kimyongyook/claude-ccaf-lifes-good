"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { DOMAINS } from "@/lib/data/domains";
import { SCENARIOS } from "@/lib/data/scenarios";
import { ALL_QUESTIONS } from "@/lib/data/questions";
import { buildPracticeSession } from "@/lib/exam-builder";
import { saveCurrentSession } from "@/lib/storage";
import type { DomainId, ScenarioId } from "@/types";

export default function PracticeStartPage() {
  const router = useRouter();
  const [domains, setDomains] = useState<Set<DomainId>>(new Set());
  const [scenarios, setScenarios] = useState<Set<ScenarioId>>(new Set());
  const [officialOnly, setOfficialOnly] = useState(false);

  const filtered = useMemo(() => {
    let pool = ALL_QUESTIONS;
    if (domains.size > 0) pool = pool.filter((q) => domains.has(q.domain));
    if (scenarios.size > 0) pool = pool.filter((q) => scenarios.has(q.scenario));
    if (officialOnly) pool = pool.filter((q) => q.sourceRef?.includes("Official"));
    return pool;
  }, [domains, scenarios, officialOnly]);

  const start = () => {
    const session = buildPracticeSession({
      domains: domains.size > 0 ? Array.from(domains) : undefined,
      scenarios: scenarios.size > 0 ? Array.from(scenarios) : undefined,
    });
    // when officialOnly, filter manually
    if (officialOnly) {
      const officialIds = new Set(
        ALL_QUESTIONS.filter((q) => q.sourceRef?.includes("Official")).map(
          (q) => q.id,
        ),
      );
      session.questionIds = session.questionIds.filter((id) => officialIds.has(id));
    }
    if (session.questionIds.length === 0) return;
    saveCurrentSession(session);
    router.push("/practice/run");
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Practice mode</h1>
        <p className="text-muted-foreground mt-1">
          Pick filters, then start. You&apos;ll get immediate feedback per
          question with every distractor explained.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Filter by domain</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {DOMAINS.map((d) => (
              <Label
                key={d.id}
                className="flex items-start gap-2 rounded-md border p-3 cursor-pointer hover:bg-muted/30"
              >
                <Checkbox
                  checked={domains.has(d.id)}
                  onCheckedChange={(v) => {
                    setDomains((prev) => {
                      const next = new Set(prev);
                      if (v) next.add(d.id);
                      else next.delete(d.id);
                      return next;
                    });
                  }}
                />
                <div className="space-y-0.5">
                  <div className="text-sm font-medium">
                    Domain {d.number} · {d.shortTitle}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Weight {Math.round(d.weight * 100)}%
                  </div>
                </div>
              </Label>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Filter by scenario</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={officialOnly}
              onCheckedChange={(v) => setOfficialOnly(!!v)}
            />
            <span className="text-sm">
              Only the 12 official sample questions
            </span>
          </Label>
          <div className="grid gap-2 sm:grid-cols-2">
            {SCENARIOS.map((s) => (
              <Label
                key={s.id}
                className="flex items-start gap-2 rounded-md border p-2.5 cursor-pointer hover:bg-muted/30"
              >
                <Checkbox
                  checked={scenarios.has(s.id)}
                  onCheckedChange={(v) => {
                    setScenarios((prev) => {
                      const next = new Set(prev);
                      if (v) next.add(s.id);
                      else next.delete(s.id);
                      return next;
                    });
                  }}
                />
                <div className="flex-1">
                  <div className="text-sm font-medium flex items-center gap-1.5">
                    {s.title}
                    {!s.isOfficial && (
                      <Badge variant="outline" className="text-[10px]">
                        reported
                      </Badge>
                    )}
                  </div>
                </div>
              </Label>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between border-t pt-6">
        <div className="text-sm text-muted-foreground">
          {filtered.length} question{filtered.length !== 1 && "s"} match your
          filters
        </div>
        <Button size="lg" onClick={start} disabled={filtered.length === 0}>
          Start practice ({filtered.length})
        </Button>
      </div>
    </div>
  );
}

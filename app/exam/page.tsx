"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  buildExamSession,
  EXAM_DURATION_MINUTES,
  EXAM_TOTAL_QUESTIONS,
} from "@/lib/exam-builder";
import { saveCurrentSession } from "@/lib/storage";
import { ALL_QUESTIONS } from "@/lib/data/questions";
import { useLocale } from "@/lib/i18n/context";

export default function ExamStartPage() {
  const router = useRouter();
  const { t } = useLocale();
  const [officialOnly, setOfficialOnly] = useState(true);

  const start = () => {
    const session = buildExamSession({ officialOnly });
    saveCurrentSession(session);
    router.push("/exam/run");
  };

  const canStart = ALL_QUESTIONS.length >= 4;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">{t.exam.title}</h1>
        <p className="text-muted-foreground mt-2">
          {t.exam.subtitle(EXAM_TOTAL_QUESTIONS, EXAM_DURATION_MINUTES)}
        </p>
      </div>

      <Card className="border-foreground/20">
        <CardHeader>
          <CardTitle className="text-base">{t.exam.configTitle}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Label className="flex items-start gap-2 cursor-pointer">
            <Checkbox
              checked={officialOnly}
              onCheckedChange={(v) => setOfficialOnly(!!v)}
              className="mt-0.5"
            />
            <div>
              <div className="text-sm font-medium">
                {t.exam.officialOnlyTitle}
              </div>
              <div className="text-xs text-muted-foreground">
                {t.exam.officialOnlyBody}
              </div>
            </div>
          </Label>
        </CardContent>
      </Card>

      <Card className="bg-muted/30">
        <CardHeader>
          <CardTitle className="text-base">{t.exam.beforeTitle}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>
            <span className="font-medium text-foreground">
              {t.exam.noPauseBold}
            </span>{" "}
            {t.exam.noPause}
          </p>
          <p>
            <span className="font-medium text-foreground">
              {t.exam.unansweredBold}
            </span>{" "}
            {t.exam.unanswered}
          </p>
          <p>
            <span className="font-medium text-foreground">
              {t.exam.scalingBold}
            </span>{" "}
            <Badge variant="outline">720</Badge> — {t.exam.scaling}
          </p>
        </CardContent>
      </Card>

      <Button
        size="lg"
        className="w-full"
        onClick={start}
        disabled={!canStart}
      >
        {t.exam.startCta(EXAM_DURATION_MINUTES)}
      </Button>
    </div>
  );
}

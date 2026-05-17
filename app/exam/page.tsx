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

export default function ExamStartPage() {
  const router = useRouter();
  const [officialOnly, setOfficialOnly] = useState(true);

  const start = () => {
    const session = buildExamSession({ officialOnly });
    saveCurrentSession(session);
    router.push("/exam/run");
  };

  const canStart = ALL_QUESTIONS.length >= 4; // at least some questions

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">Exam simulation</h1>
        <p className="text-muted-foreground mt-2">
          Faithful re-creation of the live test format. 4 scenarios drawn at
          random, {EXAM_TOTAL_QUESTIONS} questions, {EXAM_DURATION_MINUTES}
          -minute timer, scaled scoring 100–1000. Answers locked — no
          explanations until the final reveal.
        </p>
      </div>

      <Card className="border-foreground/20">
        <CardHeader>
          <CardTitle className="text-base">Configuration</CardTitle>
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
                Use only the 6 official scenarios
              </div>
              <div className="text-xs text-muted-foreground">
                Recommended for early prep. Untick to include the 7 additional
                scenarios reported by exam takers.
              </div>
            </div>
          </Label>
        </CardContent>
      </Card>

      <Card className="bg-muted/30">
        <CardHeader>
          <CardTitle className="text-base">Before you start</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>
            <span className="font-medium text-foreground">No pause.</span> The
            timer keeps running. Refreshing the page is fine — your progress is
            saved locally.
          </p>
          <p>
            <span className="font-medium text-foreground">
              Unanswered = incorrect.
            </span>{" "}
            Faithful to the live exam. There is no penalty for guessing.
          </p>
          <p>
            <span className="font-medium text-foreground">Scaling.</span> Pass
            threshold is <Badge variant="outline">720</Badge>, anchored at ~72%
            raw. Below 72% raw scales 100–720; above, 720–1000. Anthropic does
            not publish the exact formula — this is an approximation.
          </p>
        </CardContent>
      </Card>

      <Button
        size="lg"
        className="w-full"
        onClick={start}
        disabled={!canStart}
      >
        Start the {EXAM_DURATION_MINUTES}-minute exam
      </Button>
    </div>
  );
}

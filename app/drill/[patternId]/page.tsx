"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { SessionRunner } from "@/components/exam/session-runner";
import { buildDrillSession } from "@/lib/exam-builder";
import { saveCurrentSession } from "@/lib/storage";
import { PATTERN_BY_ID } from "@/lib/data/patterns";
import type { ExamSession, PatternId } from "@/types";

export default function DrillRunPage({
  params,
}: {
  params: Promise<{ patternId: string }>;
}) {
  const { patternId } = use(params);
  const router = useRouter();
  const [session, setSession] = useState<ExamSession | null>(null);

  useEffect(() => {
    const pattern = PATTERN_BY_ID[patternId as PatternId];
    if (!pattern) {
      router.replace("/drill");
      return;
    }
    const s = buildDrillSession(patternId as PatternId);
    if (s.questionIds.length === 0) {
      router.replace("/drill");
      return;
    }
    saveCurrentSession(s);
    setSession(s);
  }, [patternId, router]);

  if (!session) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center text-sm text-muted-foreground">
        Loading drill…
      </div>
    );
  }
  return <SessionRunner session={session} />;
}

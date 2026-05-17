"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SessionRunner } from "@/components/exam/session-runner";
import { loadCurrentSession } from "@/lib/storage";
import type { ExamSession } from "@/types";

export default function PracticeRunPage() {
  const router = useRouter();
  const [session, setSession] = useState<ExamSession | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const s = loadCurrentSession();
    if (!s || s.mode !== "practice") {
      router.replace("/practice");
      return;
    }
    setSession(s);
    setChecked(true);
  }, [router]);

  if (!checked || !session) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center text-sm text-muted-foreground">
        Loading session…
      </div>
    );
  }
  return <SessionRunner session={session} />;
}

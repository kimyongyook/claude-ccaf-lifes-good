"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { QuestionCard } from "./question-card";
import { Timer } from "./timer";
import { sessionQuestions, sessionModeLabel } from "@/lib/exam-builder";
import {
  appendHistory,
  clearCurrentSession,
  saveCurrentSession,
} from "@/lib/storage";
import { computeResult } from "@/lib/scoring";
import type { AnswerLetter, ExamSession } from "@/types";

interface Props {
  session: ExamSession;
}

export function SessionRunner({ session: initial }: Props) {
  const router = useRouter();
  const [session, setSession] = useState<ExamSession>(initial);
  const [index, setIndex] = useState(0);
  // For practice/drill: which questions have been submitted (answer revealed).
  const [submittedIds, setSubmittedIds] = useState<Set<string>>(new Set());
  const [confirmFinish, setConfirmFinish] = useState(false);
  const finishedRef = useRef(false);

  const questions = useMemo(() => sessionQuestions(session), [session]);
  const currentQ = questions[index];
  const total = questions.length;

  const isExam = session.mode === "exam";
  const isPractice = session.mode === "practice";
  const isDrill = session.mode === "drill";

  // Persist session to localStorage whenever it changes
  useEffect(() => {
    saveCurrentSession(session);
  }, [session]);

  // Exam deadline (absolute timestamp for the timer)
  const deadlineMs = useMemo(() => {
    if (!isExam) return Number.POSITIVE_INFINITY;
    return session.startedAt + (session.timeRemainingMs ?? 0);
  }, [isExam, session.startedAt, session.timeRemainingMs]);

  const finishSession = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;

    const finishedAt = Date.now();
    const finalSession: ExamSession = {
      ...session,
      finishedAt,
    };
    const result = computeResult({ session: finalSession, questions });
    appendHistory(result);
    clearCurrentSession();
    router.replace(`/results/${result.sessionId}`);
  }, [questions, router, session]);

  if (!currentQ) {
    return (
      <div className="text-center py-10">
        <p className="text-muted-foreground">No questions in this session.</p>
      </div>
    );
  }

  const selectedFor = (qid: string): AnswerLetter | null =>
    session.answers[qid]?.selectedAnswer ?? null;

  const handleSelect = (answer: AnswerLetter) => {
    if (!currentQ) return;
    const correct = answer === currentQ.correctAnswer;
    setSession((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [currentQ.id]: {
          questionId: currentQ.id,
          selectedAnswer: answer,
          correct,
        },
      },
    }));
  };

  const handleSubmit = () => {
    setSubmittedIds((prev) => new Set(prev).add(currentQ.id));
  };

  const goNext = () => {
    if (index < total - 1) {
      setIndex((i) => i + 1);
    } else {
      // last question - finish (with confirmation in exam mode)
      if (isExam) setConfirmFinish(true);
      else finishSession();
    }
  };

  const goPrev = () => {
    if (index > 0) setIndex((i) => i - 1);
  };

  const submitted =
    (isPractice || isDrill) && submittedIds.has(currentQ.id);
  const selected = selectedFor(currentQ.id);
  const answeredCount = Object.values(session.answers).filter(
    (a) => a.selectedAnswer !== null && a.selectedAnswer !== undefined,
  ).length;
  const progress = total > 0 ? ((index + 1) / total) * 100 : 0;

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 space-y-5">
      {/* ── Top status bar ─────────────────────────────── */}
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs text-muted-foreground space-y-0.5">
          <div className="font-mono">
            {sessionModeLabel(session.mode)} session
          </div>
          <div>
            Answered: {answeredCount} / {total}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isExam && (
            <Timer
              deadlineMs={deadlineMs}
              onExpire={finishSession}
              paused={finishedRef.current}
            />
          )}
          <Button
            size="sm"
            variant="outline"
            onClick={() => setConfirmFinish(true)}
          >
            {isExam ? "Submit exam" : "End session"}
          </Button>
        </div>
      </div>

      <Progress value={progress} className="h-1.5" />

      <QuestionCard
        question={currentQ}
        index={index}
        total={total}
        mode={session.mode}
        selected={selected}
        submitted={submitted}
        onSelect={handleSelect}
        onSubmit={handleSubmit}
        onNext={goNext}
        onPrev={goPrev}
        canPrev={index > 0}
        canNext={true}
        finishLabel={index === total - 1 ? "Finish" : undefined}
      />

      {/* Compact question palette */}
      <div className="flex flex-wrap gap-1.5">
        {questions.map((q, i) => {
          const isAnswered = session.answers[q.id]?.selectedAnswer != null;
          const isCurrent = i === index;
          return (
            <button
              key={q.id}
              onClick={() => setIndex(i)}
              className={`size-7 text-[11px] font-mono rounded border transition-colors ${
                isCurrent
                  ? "border-foreground bg-foreground text-background"
                  : isAnswered
                    ? "border-foreground/30 bg-muted text-foreground"
                    : "border-border text-muted-foreground hover:bg-muted/50"
              }`}
              aria-label={`Go to question ${i + 1}`}
              aria-current={isCurrent ? "true" : undefined}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      <AlertDialog open={confirmFinish} onOpenChange={setConfirmFinish}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {isExam ? "Submit exam?" : "End session?"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {answeredCount < total ? (
                <>
                  You have answered {answeredCount} of {total}. Unanswered
                  questions are scored as incorrect.
                </>
              ) : (
                <>All questions answered. Ready to see your results?</>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep going</AlertDialogCancel>
            <AlertDialogAction onClick={finishSession}>
              Submit & see results
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

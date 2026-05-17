"use client";

import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { PATTERN_BY_ID } from "@/lib/data/patterns";
import { useLocale } from "@/lib/i18n/context";
import type { AnswerLetter, Question } from "@/types";

interface Props {
  question: Question;
  selected: AnswerLetter | null;
}

export function AnswerExplanation({ question, selected }: Props) {
  const { t } = useLocale();
  const correct = question.correctAnswer;
  const isCorrect = selected === correct;

  const headerText = isCorrect
    ? t.common.correct
    : selected
      ? t.common.incorrect
      : t.common.notFound;

  return (
    <div className="space-y-4">
      <Alert
        variant={isCorrect ? "default" : "destructive"}
        className={
          isCorrect
            ? "border-green-600/30 bg-green-600/5 dark:bg-green-500/10 text-foreground"
            : ""
        }
      >
        <AlertTitle className="flex items-center gap-2">
          {headerText}
          <Badge variant="outline" className="font-mono text-[10px]">
            {t.common.answerLabel}: {correct}
          </Badge>
        </AlertTitle>
        <AlertDescription className="mt-2 text-sm leading-relaxed">
          {question.explanation.correct}
        </AlertDescription>
      </Alert>

      <div className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Why the other options are wrong
        </h4>
        <ul className="space-y-2">
          {(["A", "B", "C", "D"] as AnswerLetter[])
            .filter((letter) => letter !== correct)
            .map((letter) => (
              <li
                key={letter}
                className={`text-sm rounded-md border px-3 py-2 ${
                  selected === letter
                    ? "border-destructive/40 bg-destructive/5"
                    : "border-border"
                }`}
              >
                <span className="font-mono text-xs font-semibold mr-2">
                  {letter})
                </span>
                <span className="text-muted-foreground">
                  {question.explanation.distractors[letter] ??
                    "Not the optimal trade-off for this architectural problem."}
                </span>
              </li>
            ))}
        </ul>
      </div>

      {question.patterns.length > 0 && (
        <>
          <Separator />
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {t.common.pattern}
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {question.patterns.map((pid) => {
                const p = PATTERN_BY_ID[pid];
                if (!p) return null;
                return (
                  <Link
                    key={pid}
                    href={`/drill/${pid}`}
                    className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs hover:bg-muted transition-colors"
                  >
                    <span>{p.title}</span>
                    <span className="text-[10px] text-muted-foreground">
                      → {t.common.drill}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

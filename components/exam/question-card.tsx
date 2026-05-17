"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardFooter,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MetadataBadges } from "./metadata-badges";
import { AnswerExplanation } from "./answer-explanation";
import { BookmarkButton } from "./bookmark-button";
import type { AnswerLetter, ExamMode, Question } from "@/types";

interface Props {
  question: Question;
  index: number;
  total: number;
  mode: ExamMode;
  selected: AnswerLetter | null;
  submitted: boolean;
  onSelect: (answer: AnswerLetter) => void;
  onSubmit: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  canPrev?: boolean;
  canNext?: boolean;
  finishLabel?: string;
}

export function QuestionCard({
  question,
  index,
  total,
  mode,
  selected,
  submitted,
  onSelect,
  onSubmit,
  onNext,
  onPrev,
  canPrev,
  canNext,
  finishLabel,
}: Props) {
  // Practice & Drill: reveal explanation immediately after submit.
  // Exam: never reveal during session.
  const reveal = (mode === "practice" || mode === "drill") && submitted;

  return (
    <Card className="border-foreground/10">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <div className="text-xs font-mono text-muted-foreground">
            Question {index + 1} / {total}
          </div>
          <BookmarkButton questionId={question.id} />
        </div>
        <MetadataBadges
          question={question}
          showSource={mode !== "exam" && submitted}
        />
      </CardHeader>

      <CardContent className="space-y-5">
        <p className="text-base leading-relaxed whitespace-pre-wrap">
          {question.question}
        </p>

        <RadioGroup
          value={selected ?? ""}
          onValueChange={(v) => !submitted && onSelect(v as AnswerLetter)}
          className="gap-2"
        >
          {(["A", "B", "C", "D"] as AnswerLetter[]).map((letter) => {
            const optionText = question.options[letter];
            const isSelected = selected === letter;
            const isCorrect = reveal && letter === question.correctAnswer;
            const isWrongSelection =
              reveal && isSelected && letter !== question.correctAnswer;

            // IMPORTANT: do NOT visually highlight which option is correct
            // until submission. Treat every option as plain text during selection.
            const stateClass = reveal
              ? isCorrect
                ? "border-green-600/50 bg-green-600/5"
                : isWrongSelection
                  ? "border-destructive/50 bg-destructive/5"
                  : "border-border"
              : isSelected
                ? "border-foreground/60 bg-muted/40"
                : "border-border hover:bg-muted/30";

            return (
              <Label
                key={letter}
                htmlFor={`${question.id}-${letter}`}
                className={`flex gap-3 rounded-md border p-3 cursor-pointer transition-colors ${stateClass} ${
                  submitted ? "cursor-default" : ""
                }`}
              >
                <RadioGroupItem
                  id={`${question.id}-${letter}`}
                  value={letter}
                  disabled={submitted}
                  className="mt-0.5"
                />
                <div className="flex-1 text-sm leading-relaxed">
                  <span className="font-mono text-xs mr-2">{letter})</span>
                  <span>{optionText}</span>
                </div>
                {reveal && isCorrect && (
                  <span className="text-xs font-medium text-green-700 dark:text-green-400 self-start">
                    correct
                  </span>
                )}
              </Label>
            );
          })}
        </RadioGroup>

        {reveal && (
          <>
            <Separator />
            <AnswerExplanation question={question} selected={selected} />
          </>
        )}
      </CardContent>

      <CardFooter className="flex flex-wrap items-center justify-between gap-3 pt-4">
        <div className="flex items-center gap-2">
          {onPrev && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onPrev}
              disabled={!canPrev}
            >
              ← Previous
            </Button>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!submitted && (mode === "practice" || mode === "drill") && (
            <Button onClick={onSubmit} disabled={selected === null}>
              Check answer
            </Button>
          )}
          {(submitted || mode === "exam") && onNext && (
            <Button
              variant={mode === "exam" ? "default" : "default"}
              onClick={onNext}
              disabled={!canNext}
            >
              {canNext ? "Next →" : (finishLabel ?? "Finish")}
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}

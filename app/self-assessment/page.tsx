"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const QUESTIONS = [
  "I have built a multi-agent system with the Claude Agent SDK (coordinator + at least 2 subagents).",
  "I have built and registered at least one MCP server.",
  "I can explain when to split a tool into purpose-specific tools vs consolidate into a generic one.",
  "I can recite the three tool_choice options (auto / any / forced) and when each applies.",
  "I can explain why a PostToolUse hook for normalization differs from a pre-call hook for compliance.",
  "I can decide between Message Batches API and real-time Messages API given an SLA constraint.",
  "I understand the three-level CLAUDE.md hierarchy and how it relates to .claude/rules/ and .claude/skills/.",
  "I know when to use fork_session vs --resume <session-name>.",
  'I can explain "hub-and-spoke" in a coordinator-subagent architecture, including why subagent context is isolated.',
  "I can list each of the 5 domains and recall their weights (27 / 18 / 20 / 20 / 15).",
];

export default function SelfAssessmentPage() {
  const [checked, setChecked] = useState<boolean[]>(
    new Array(QUESTIONS.length).fill(false),
  );

  const count = checked.filter(Boolean).length;
  const pct = (count / QUESTIONS.length) * 100;
  const verdict = verdictFor(count);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">Readiness self-check</h1>
        <p className="text-muted-foreground">
          10 yes/no questions distilled from Reddit field reports. Tick what
          you can answer cold, without notes. This stays in your browser — no
          submit.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            {count} / {QUESTIONS.length} confirmed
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
        Field-report note: the 890-point candidate with &quot;zero prep&quot;
        had years of production experience already. Surface confidence on
        absorbed material is not the same as having the patterns hot in
        working memory.
      </section>
    </div>
  );
}

function verdictFor(count: number): {
  label: string;
  tone: "default" | "secondary" | "destructive" | "outline";
  message: string;
} {
  if (count >= 9)
    return {
      label: "Ready to schedule",
      tone: "default",
      message: "Move to two timed practice exams. Aim for 720+ both.",
    };
  if (count >= 7)
    return {
      label: "Close — drill weak patterns",
      tone: "secondary",
      message: "Use Drill mode on whatever you didn't check off.",
    };
  if (count >= 4)
    return {
      label: "Mid-prep",
      tone: "secondary",
      message: "Ship one Cookbook example end-to-end before more theory.",
    };
  return {
    label: "Early prep",
    tone: "outline",
    message:
      "Reading the exam guide and Playbook front-to-back is the next step.",
  };
}

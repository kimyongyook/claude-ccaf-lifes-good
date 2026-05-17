import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ROADMAPS = [
  {
    duration: "Minimal (1 week)",
    intensity: "If you already work with Agent SDK and MCP",
    steps: [
      "Memorize the Architect's Reference Matrix and the 5 golden rules",
      "Build one Agent SDK example from the Cookbook end-to-end",
      "Take the practice exam under timed conditions twice",
    ],
  },
  {
    duration: "Safe (2–3 weeks)",
    intensity: "Recommended for most candidates",
    steps: [
      "Week 1: Read the exam guide + Playbook front-to-back. Map every Reddit-reported scenario to its pattern signatures.",
      "Week 2: Cookbook hands-on — multi-agent orchestration, MCP tool design, structured extraction pipeline.",
      "Week 3: Practice exams under timed conditions. Drill weak patterns daily until <50% accuracy patterns clear 70%.",
    ],
  },
  {
    duration: "Confident (1 month+)",
    intensity: "If your day job isn't Claude-heavy",
    steps: [
      "Build one production-grade agent: multi-agent + MCP + hooks + structured handoff",
      "Write down every architectural decision and which pattern it maps to",
      "Take 3–5 full mock exams across all 13 scenarios with >85% raw accuracy before scheduling the real exam",
    ],
  },
];

export default function RoadmapPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">Study roadmap</h1>
        <p className="text-muted-foreground">
          Three intensity levels. Pick based on your hands-on Claude
          experience.
        </p>
      </header>

      <div className="space-y-4">
        {ROADMAPS.map((r) => (
          <Card key={r.duration} className="border-l-4 border-l-foreground/40">
            <CardHeader>
              <CardTitle className="flex items-baseline gap-3 text-base">
                <span>{r.duration}</span>
                <Badge variant="outline">{r.intensity}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {r.steps.map((step, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-sm text-muted-foreground"
                  >
                    <span className="font-mono text-foreground/60 text-xs mt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="rounded-lg border bg-muted/30 p-6 space-y-3">
        <h2 className="text-sm font-semibold">Before sitting the live exam</h2>
        <ul className="space-y-1 text-sm text-muted-foreground">
          <li>✓ Reference Matrix memorized (16 pattern intersections)</li>
          <li>✓ 5 golden rules recall under 30 seconds each</li>
          <li>✓ Practice exam: scaled 720+ in two consecutive attempts</li>
          <li>✓ Quiet space, camera, mic, ID ready (proctored exam)</li>
          <li>✓ $99 paid, exam scheduled</li>
        </ul>
      </section>

      <div className="flex gap-3">
        <Link href="/self-assessment" className={buttonVariants()}>
          Take the readiness self-check
        </Link>
        <Link
          href="/resources"
          className={buttonVariants({ variant: "outline" })}
        >
          External resources
        </Link>
      </div>
    </div>
  );
}

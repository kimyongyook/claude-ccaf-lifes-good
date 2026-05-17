import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Resource {
  title: string;
  url: string;
  blurb: string;
  weight: 1 | 2 | 3;
}

const OFFICIAL: Resource[] = [
  {
    title: "Claude Certified Architect – Foundations exam guide",
    url: "https://anthropic.skilljar.com/claude-certified-architect-foundations-access-request",
    blurb:
      "The authoritative source. 40 pages with 12 sample questions. Marked Confidential — for personal study.",
    weight: 3,
  },
  {
    title: "Anthropic Cookbook",
    url: "https://github.com/anthropics/claude-cookbooks",
    blurb:
      "Hands-on examples for every domain. Prioritize claude_agent_sdk/, patterns/agents/, tool_use/, managed_agents/.",
    weight: 3,
  },
  {
    title: "Claude API docs",
    url: "https://docs.claude.com/",
    blurb: "tool_use semantics, tool_choice options, Message Batches API.",
    weight: 2,
  },
  {
    title: "Model Context Protocol docs",
    url: "https://modelcontextprotocol.io/",
    blurb: "MCP server scoping, resource exposure, error contract.",
    weight: 2,
  },
  {
    title: "Claude Agent SDK reference",
    url: "https://code.claude.com/docs/en/sdk/sdk-overview",
    blurb:
      "AgentDefinition, Task tool, allowedTools, hooks (PostToolUse / pre-call interception).",
    weight: 2,
  },
  {
    title: "Hooks guide",
    url: "https://code.claude.com/docs/en/hooks-guide",
    blurb: "App-layer compliance intercepts — the highest-leverage pattern.",
    weight: 2,
  },
];

const COMMUNITY: Resource[] = [
  {
    title: "r/ClaudeAI",
    url: "https://reddit.com/r/ClaudeAI",
    blurb: "Exam takers' field reports, scenario mismatch warnings.",
    weight: 2,
  },
  {
    title: "r/claudeskills",
    url: "https://reddit.com/r/claudeskills",
    blurb: "Skill-related discussions and exam-prep posts.",
    weight: 1,
  },
  {
    title: "985-scorer's mock (Vercel)",
    url: "https://claude-certified-architect-mock-exam-cyberskill.vercel.app",
    blurb:
      "Reference implementation. Worth comparing against this site after a few practice rounds.",
    weight: 2,
  },
];

const COOKBOOK_PICKS: { folder: string; domain: string; weight: 1 | 2 | 3 }[] = [
  { folder: "claude_agent_sdk", domain: "Domain 1 — Agentic Architecture", weight: 3 },
  { folder: "patterns/agents", domain: "Domain 1 — Orchestration", weight: 3 },
  { folder: "managed_agents", domain: "Domain 1 — Lifecycle", weight: 3 },
  { folder: "multimodal/using_sub_agents.ipynb", domain: "Domain 1 — Subagents", weight: 3 },
  { folder: "tool_use", domain: "Domain 2 — Tool design + MCP", weight: 3 },
  { folder: "tool_evaluation", domain: "Domain 2 — Tool evaluation", weight: 2 },
  { folder: "extended_thinking", domain: "Domain 4 — Reasoning", weight: 2 },
  { folder: "misc/prompt_caching.ipynb", domain: "Domain 5 — Context", weight: 2 },
  { folder: "misc/how_to_enable_json_mode.ipynb", domain: "Domain 4 — Structured output", weight: 2 },
  { folder: "misc/building_evals.ipynb", domain: "Domain 4 — Evals", weight: 2 },
];

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-12">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">External resources</h1>
        <p className="text-muted-foreground">
          Curated by candidates who scored 985, 893, 890. Cookbook first,
          everything else second.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Official Anthropic</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {OFFICIAL.map((r) => (
            <ResourceCard key={r.url} {...r} />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Cookbook priorities</h2>
        <p className="text-sm text-muted-foreground">
          The single highest-leverage prep activity is shipping one of these
          Cookbook examples end-to-end. Pick by your weakest domain.
        </p>
        <div className="grid gap-2">
          {COOKBOOK_PICKS.map((c) => (
            <Link
              key={c.folder}
              href={`https://github.com/anthropics/claude-cookbooks/tree/main/${c.folder}`}
              target="_blank"
              rel="noreferrer"
            >
              <Card className="hover:bg-muted/30 transition-colors">
                <CardContent className="py-3 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-mono">{c.folder}</div>
                    <div className="text-xs text-muted-foreground">
                      {c.domain}
                    </div>
                  </div>
                  <PriorityBadge weight={c.weight} />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Community</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {COMMUNITY.map((r) => (
            <ResourceCard key={r.url} {...r} />
          ))}
        </div>
      </section>

      <section className="rounded-lg border bg-muted/30 p-6">
        <h3 className="text-sm font-semibold mb-1">⚠️ Reddit warning</h3>
        <p className="text-sm text-muted-foreground">
          Avoid third-party mock exams (skillcertpro, etc.). Field reports say
          they cover narrow slices and don&apos;t generalize. Anthropic&apos;s
          own practice exam + the patterns covered here are sufficient.
        </p>
      </section>
    </div>
  );
}

function ResourceCard({ title, url, blurb, weight }: Resource) {
  return (
    <Link href={url} target="_blank" rel="noreferrer">
      <Card className="h-full hover:bg-muted/30 transition-colors">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            {title}
            <PriorityBadge weight={weight} />
          </CardTitle>
        </CardHeader>
        <CardContent className="text-xs text-muted-foreground pb-4">
          {blurb}
        </CardContent>
      </Card>
    </Link>
  );
}

function PriorityBadge({ weight }: { weight: 1 | 2 | 3 }) {
  const label = weight === 3 ? "★★★ core" : weight === 2 ? "★★" : "★";
  return (
    <Badge variant="outline" className="text-[10px] font-mono">
      {label}
    </Badge>
  );
}

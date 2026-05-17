import { Badge } from "@/components/ui/badge";
import { DOMAIN_BY_ID } from "@/lib/data/domains";
import { SCENARIO_BY_ID } from "@/lib/data/scenarios";
import type { Question } from "@/types";

interface Props {
  question: Question;
  showSource?: boolean;
}

export function MetadataBadges({ question, showSource = false }: Props) {
  const domain = DOMAIN_BY_ID[question.domain];
  const scenario = SCENARIO_BY_ID[question.scenario];

  return (
    <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
      <Badge variant="outline" className="font-mono">
        Domain {domain.number} · {Math.round(domain.weight * 100)}%
      </Badge>
      <Badge variant="secondary" className="font-normal">
        {scenario.title}
      </Badge>
      <DifficultyDots level={question.difficulty} />
      {showSource && question.sourceRef && (
        <Badge variant="outline" className="font-mono text-muted-foreground">
          {question.sourceRef}
        </Badge>
      )}
    </div>
  );
}

function DifficultyDots({ level }: { level: 1 | 2 | 3 }) {
  return (
    <span
      className="inline-flex items-center gap-0.5"
      aria-label={`Difficulty ${level} of 3`}
    >
      <span className="text-[10px] text-muted-foreground mr-1">Difficulty</span>
      {[1, 2, 3].map((i) => (
        <span
          key={i}
          className={`inline-block size-1.5 rounded-full ${
            i <= level ? "bg-foreground" : "bg-foreground/20"
          }`}
        />
      ))}
    </span>
  );
}

"use client";

import { useEffect, useState } from "react";
import { formatHhMmSs } from "@/lib/format";

interface Props {
  /** Absolute timestamp (ms) when the timer should hit 0. */
  deadlineMs: number;
  onExpire?: () => void;
  paused?: boolean;
}

export function Timer({ deadlineMs, onExpire, paused }: Props) {
  const [now, setNow] = useState<number>(() => Date.now());

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [paused]);

  const remaining = Math.max(0, deadlineMs - now);

  useEffect(() => {
    if (remaining === 0 && onExpire) onExpire();
  }, [remaining, onExpire]);

  const lowTime = remaining < 5 * 60 * 1000;
  const criticalTime = remaining < 60 * 1000;

  return (
    <div
      className={`font-mono text-sm tabular-nums px-2.5 py-1 rounded-md border ${
        criticalTime
          ? "border-destructive text-destructive animate-pulse"
          : lowTime
            ? "border-destructive/40 text-destructive"
            : "border-border text-foreground"
      }`}
      aria-live={lowTime ? "polite" : "off"}
    >
      {formatHhMmSs(remaining)}
    </div>
  );
}

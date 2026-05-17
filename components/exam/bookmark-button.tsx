"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { toggleBookmark, loadBookmarks } from "@/lib/storage";
import { useLocale } from "@/lib/i18n/context";

interface Props {
  questionId: string;
}

export function BookmarkButton({ questionId }: Props) {
  const { t } = useLocale();
  const [marked, setMarked] = useState(false);

  useEffect(() => {
    setMarked(loadBookmarks().includes(questionId));
  }, [questionId]);

  const onClick = () => {
    const updated = toggleBookmark(questionId);
    setMarked(updated.includes(questionId));
  };

  return (
    <Button
      onClick={onClick}
      size="sm"
      variant={marked ? "secondary" : "ghost"}
      aria-pressed={marked}
      aria-label={marked ? t.common.bookmarked : t.common.bookmark}
    >
      <span className="inline-block size-3.5">{marked ? "★" : "☆"}</span>
      <span className="ml-1 text-xs">
        {marked ? t.common.bookmarked : t.common.bookmark}
      </span>
    </Button>
  );
}

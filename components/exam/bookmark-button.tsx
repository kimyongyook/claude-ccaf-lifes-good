"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { toggleBookmark, loadBookmarks } from "@/lib/storage";

interface Props {
  questionId: string;
}

export function BookmarkButton({ questionId }: Props) {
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
      aria-label={marked ? "Remove bookmark" : "Add bookmark"}
    >
      <span className="inline-block size-3.5">
        {marked ? "★" : "☆"}
      </span>
      <span className="ml-1 text-xs">
        {marked ? "Bookmarked" : "Bookmark"}
      </span>
    </Button>
  );
}

"use client";

import { LayoutGrid, List } from "lucide-react";
import type { ViewMode } from "@/hooks/use-view-mode";
import { SegmentedControl } from "../ui/segmented-control";

const OPTIONS = [
  {
    value: "grid" as const,
    label: <LayoutGrid size={16} role="img" aria-label="카드" />,
  },
  {
    value: "list" as const,
    label: <List size={16} role="img" aria-label="목록" />,
  },
];

export function ViewToggle({
  viewMode,
  onToggle,
}: {
  viewMode: ViewMode;
  onToggle: (mode: ViewMode) => void;
}) {
  return (
    <SegmentedControl
      label="보기 방식"
      options={OPTIONS}
      value={viewMode}
      onChange={onToggle}
      className="shrink-0"
      thumbClassName="bg-background shadow-sm"
    />
  );
}

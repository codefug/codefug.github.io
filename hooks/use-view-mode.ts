"use client";

import { useSessionStorage } from "@mantine/hooks";
import { startTransition } from "react";
import { SESSION_KEY } from "@/constants/storage";

export type ViewMode = "grid" | "list";

/** 저장값은 첫 렌더 뒤에 반영돼 잠깐 기본값이 보인다. 처음부터 정해진 방식이 필요한 목록은 지역 상태를 쓴다. */
export function useViewMode(scope: string) {
  const [viewMode, setViewMode] = useSessionStorage<ViewMode>({
    key: SESSION_KEY.VIEW_MODE(scope),
    defaultValue: "list",
  });

  // transition으로 바꿔야 썸네일이 새 자리로 이어져 움직인다.
  const toggle = (mode: ViewMode) => startTransition(() => setViewMode(mode));

  return { viewMode, toggle };
}

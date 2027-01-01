"use client";

import { createLoader, useLoadOnOpen } from "@/hooks/use-load-on-open";
import type { BottomSheetProps } from "./bottom-sheet";
import { LoadingBar } from "./loading-bar";

const sheetLoader = createLoader<BottomSheetProps>(() =>
  import("./bottom-sheet").then((module) => module.default),
);

export const preloadBottomSheet = sheetLoader.preloadProps;

/** 처음 열 때 받는 바텀시트. 연 뒤에는 닫히는 움직임을 위해 남겨 둔다. */
export function LazyBottomSheet(props: BottomSheetProps) {
  const { isOpen, onClose, title } = props;
  const BottomSheet = useLoadOnOpen(sheetLoader, isOpen, onClose);

  if (isOpen && !BottomSheet) return <LoadingBar label={`${title} 여는 중`} />;
  // biome-ignore lint/nursery/useReactCompiler: 렌더할 때 만든 것이 아니라 받아 둔 컴포넌트다. 받은 뒤에는 바뀌지 않는다.
  return BottomSheet && <BottomSheet {...props} />;
}

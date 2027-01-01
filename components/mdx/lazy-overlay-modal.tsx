"use client";

import { LoadingBar } from "@/components/ui/loading-bar";
import { createLoader, useLoadOnOpen } from "@/hooks/use-load-on-open";
import type { OverlayModalProps } from "./overlay-modal";

const modalLoader = createLoader<OverlayModalProps>(() =>
  import("./overlay-modal").then((module) => module.default),
);

export const preloadOverlayModal = modalLoader.preloadProps;

/** 처음 열 때 받는 크게 보기 창. 여는 쪽이 마운트로 연다. */
export function LazyOverlayModal(props: OverlayModalProps) {
  const OverlayModal = useLoadOnOpen(modalLoader, true, props.onClose);

  if (!OverlayModal) return <LoadingBar label="크게 보기 여는 중" />;
  // biome-ignore lint/nursery/useReactCompiler: 렌더할 때 만든 것이 아니라 받아 둔 컴포넌트다. 받은 뒤에는 바뀌지 않는다.
  return <OverlayModal {...props} />;
}

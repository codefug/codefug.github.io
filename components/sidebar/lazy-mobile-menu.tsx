"use client";

import { LoadingBar } from "@/components/ui/loading-bar";
import { useSidebar } from "@/components/ui/sidebar";
import { createLoader, useLoadOnOpen } from "@/hooks/use-load-on-open";

const menuLoader = createLoader(() =>
  import("./mobile-menu").then((module) => module.MobileMenu),
);

export const preloadMobileMenu = menuLoader.preloadProps;

/** 처음 열 때 받는 메뉴. 연 뒤에는 닫히는 움직임을 위해 남겨 둔다. */
export function LazyMobileMenu() {
  const { openMobile, setOpenMobile } = useSidebar();
  const MobileMenu = useLoadOnOpen(menuLoader, openMobile, () =>
    setOpenMobile(false),
  );

  if (openMobile && !MobileMenu) return <LoadingBar label="메뉴 여는 중" />;
  // biome-ignore lint/nursery/useReactCompiler: 렌더할 때 만든 것이 아니라 받아 둔 컴포넌트다. 받은 뒤에는 바뀌지 않는다.
  return MobileMenu && <MobileMenu />;
}

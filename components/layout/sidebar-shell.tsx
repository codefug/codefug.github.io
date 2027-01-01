"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useState } from "react";
import { isPrintPath } from "@/constants/path";
import { SidebarProvider } from "../ui/sidebar";

/** effect로 닫으면 하이드레이션 후 한 번 번쩍이므로, 경로로 첫 렌더부터 닫힌 상태를 계산한다. */
export function SidebarShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isOff = isPrintPath(pathname);
  // 메뉴는 헤더에 있으므로 닫아 두고, 분류를 훑어볼 때만 연다. 본문이 화면 가운데에 온다.
  const [open, setOpen] = useState(false);

  return (
    <SidebarProvider
      open={isOff ? false : open}
      onOpenChange={isOff ? undefined : setOpen}
    >
      {children}
    </SidebarProvider>
  );
}

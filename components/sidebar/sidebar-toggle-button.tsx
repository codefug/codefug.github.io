"use client";

import { Menu } from "lucide-react";
import { useSidebar } from "@/components/ui/sidebar";
import { preloadMobileMenu } from "./lazy-mobile-menu";

export function SidebarToggleButton() {
  const { toggleSidebar, isMobile, open, openMobile } = useSidebar();
  return (
    <button
      type="button"
      onClick={toggleSidebar}
      {...(isMobile && preloadMobileMenu)}
      // 그림은 그대로 두고 누르는 자리만 손가락 크기(44px)로 넓힌다.
      className="press -m-1.5 flex size-11 cursor-pointer items-center justify-center rounded-lg hover:bg-accent hover:text-foreground"
      aria-label="메뉴 열기/닫기"
      aria-expanded={isMobile ? openMobile : open}
    >
      <Menu size={20} />
    </button>
  );
}

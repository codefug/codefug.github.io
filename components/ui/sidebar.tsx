"use client";

import { useDidUpdate, useHotkeys, useMediaQuery } from "@mantine/hooks";
import { usePathname } from "next/navigation";
import {
  type ComponentProps,
  type CSSProperties,
  useCallback,
  useDeferredValue,
  useMemo,
  useState,
} from "react";
import { MEDIA_QUERY } from "@/constants/media-query";
import { createStrictContext } from "@/lib/create-strict-context";
import { cn } from "@/lib/utils";

const SIDEBAR_WIDTH = "16rem";

type SidebarContext = {
  state: "expanded" | "collapsed";
  open: boolean;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
};

const [SidebarContextProvider, useSidebar] =
  createStrictContext<SidebarContext>("Sidebar");

function SidebarProvider({
  open,
  onOpenChange,
  className,
  style,
  children,
  ...props
}: ComponentProps<"div"> & {
  open: boolean;
  /** 없으면 넓은 화면의 사이드바를 여닫지 않는다. */
  onOpenChange?: (open: boolean) => void;
}) {
  // 서버와 첫 렌더를 맞추려고 false로 시작한다.
  // 바뀐 값은 미뤄서 넘긴다. 본문 스크립트가 다 오기 전에 context가 급히 바뀌면
  // React가 서버가 그린 본문을 버리고 Suspense의 fallback을 잠깐 보여 준다.
  const isTablet = useDeferredValue(useMediaQuery(MEDIA_QUERY.BELOW_LG));
  const [openMobile, setOpenMobile] = useState(false);
  // 메뉴를 연 채 화면을 넓히면 닫는다. 두면 다시 좁혔을 때 누르지 않은 메뉴가 떠 있다.
  if (!isTablet && openMobile) setOpenMobile(false);

  // 메뉴를 연 채 뒤로 가면 닫는다. 이 자리는 페이지가 바뀌어도 그대로라 두면 앞 화면 위에 남는다.
  const pathname = usePathname();
  useDidUpdate(() => setOpenMobile(false), [pathname]);

  const toggleSidebar = useCallback(() => {
    if (isTablet) setOpenMobile((open) => !open);
    else onOpenChange?.(!open);
  }, [isTablet, onOpenChange, open]);

  useHotkeys([["mod+B", toggleSidebar, { usePhysicalKeys: true }]], [], true);

  // data-state="expanded" | "collapsed"로 Tailwind 스타일을 걸기 위한 값이다.
  const state = open ? "expanded" : "collapsed";

  const contextValue = useMemo<SidebarContext>(
    () => ({
      state,
      open,
      isMobile: isTablet,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, isTablet, openMobile, toggleSidebar],
  );

  return (
    <SidebarContextProvider value={contextValue}>
      <div
        style={{ "--sidebar-width": SIDEBAR_WIDTH, ...style } as CSSProperties}
        className={cn("flex min-h-svh w-full", className)}
        {...props}
      >
        {children}
      </div>
    </SidebarContextProvider>
  );
}

function Sidebar({ className, children, ...props }: ComponentProps<"div">) {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  return (
    <div
      className="group hidden text-sidebar-foreground md:block"
      data-state={state}
      // 접어도 화면 밖으로 밀릴 뿐이라, 막지 않으면 Tab이 보이지 않는 링크로 간다.
      inert={isCollapsed}
    >
      {/* 사이드바는 화면에 고정돼 있어, 본문이 밀리도록 같은 폭의 빈 자리를 둔다. */}
      <div className="relative h-svh w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear group-data-[state=collapsed]:w-0" />
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-10 hidden h-svh w-(--sidebar-width) border-r transition-[left] duration-200 ease-linear group-data-[state=collapsed]:left-[calc(var(--sidebar-width)*-1)] md:flex",
          className,
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          className="flex h-full w-full flex-col bg-sidebar"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function SidebarHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-sidebar="header"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  );
}

function SidebarContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-sidebar="content"
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-2 overflow-auto",
        className,
      )}
      {...props}
    />
  );
}

function SidebarGroup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-sidebar="group"
      className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
      {...props}
    />
  );
}

function SidebarGroupContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-sidebar="group-content"
      className={cn("w-full text-sm", className)}
      {...props}
    />
  );
}

export {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarProvider,
  useSidebar,
};

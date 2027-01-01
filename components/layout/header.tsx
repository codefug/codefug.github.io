"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isPostPath, PATH } from "@/constants/path";
import { AUTHOR_NAME_EN } from "@/constants/site";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { cn } from "@/lib/utils";
import { OccasionMark } from "../seasonal/occasion-mark";
import { SidebarToggleButton } from "../sidebar/sidebar-toggle-button";
import { HeaderNavigation } from "./header-navigation";
import { ThemeToggle } from "./theme-toggle";

/** 정적 헤더 높이(px). 이보다 위에서는 정적 헤더가 보이므로 떠 있는 헤더를 띄우지 않는다. */
const STATIC_HEADER_HEIGHT = 65;

/**
 * 맨 위에는 문서 흐름에 놓인 정적 헤더를 두고, 스크롤해 내려간 뒤 위로 올릴 때만 떠 있는 헤더를 내린다.
 * 서버는 스크롤 위치를 모르지만, 정적 헤더는 위치와 상관없이 늘 같고 떠 있는 헤더는 처음에 숨어 있으니
 * 어느 위치에서 새로고침해도 헤더가 떴다가 사라지지 않는다.
 */
export default function Header() {
  const direction = useScrollDirection(STATIC_HEADER_HEIGHT);
  const isFloating = direction === "up";
  const pathName = usePathname();
  const showReadingProgress = isPostPath(pathName);

  return (
    <>
      {/* 스크롤로 헤더가 숨어도 진행률 바는 보여야 해서 헤더 밖에 둔다. */}
      {showReadingProgress && <ReadingProgressBar />}
      <header className="border-border/50 border-b bg-background print:hidden">
        <HeaderBar />
      </header>
      {/* 높이 0인 sticky 자리에 걸어 두면 fixed와 달리 사이드바를 뺀 본문 폭을 그대로 따른다. */}
      <div className="sticky top-0 z-30 h-0 print:hidden">
        <div
          inert={!isFloating}
          className={cn(
            // 흐림 효과는 스크롤할 때마다 다시 계산해 휴대폰에서 무겁다. 넓은 화면에서만 쓴다.
            "floating-header border-border/50 border-b bg-background md:bg-background/80 md:backdrop-blur-md",
            isFloating ? "translate-y-0" : "invisible -translate-y-full",
            // 맨 위에 닿아 숨을 때는 아래 정적 헤더와 겹쳐 보이지 않게 바로 숨긴다.
            direction !== "top" &&
              "transition-[translate,visibility] duration-300 motion-reduce:transition-none",
          )}
        >
          <HeaderBar />
        </div>
      </div>
    </>
  );
}

function HeaderBar() {
  return (
    <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-6 p-4">
      <section className="flex items-center gap-4">
        <SidebarToggleButton />
        <Link
          href={PATH.HOME}
          className="-my-2 flex shrink-0 items-center py-2 transition-opacity hover:opacity-75"
        >
          <span className="font-bold text-foreground text-lg tracking-tight">
            {AUTHOR_NAME_EN}
          </span>
          <OccasionMark />
        </Link>
      </section>
      <section className="flex items-center gap-4 font-semibold text-sm md:text-base">
        <HeaderNavigation />
        <ThemeToggle />
      </section>
    </div>
  );
}

/** 스크롤에 맞춰 늘어나는 일은 CSS가 한다(app/globals.css). 지원하지 않는 브라우저에서는 보이지 않는다. */
function ReadingProgressBar() {
  return (
    <div
      aria-hidden="true"
      className="reading-progress fixed top-0 right-0 left-0 z-50 h-0.75 origin-left scale-x-0 bg-primary print:hidden"
    />
  );
}

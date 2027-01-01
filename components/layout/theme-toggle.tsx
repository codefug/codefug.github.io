"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { memo } from "react";

/**
 * 서버는 테마를 모르지만 next-themes가 그리기 전에 <html>에 dark 클래스를 단다.
 * 그래서 버튼은 처음부터 그리고 아이콘만 CSS로 고른다. 마운트를 기다려 자리표시를 두면 크기가 달라 헤더가 밀린다.
 */
export const ThemeToggle = memo(function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="테마 전환"
      className="press -m-1.5 flex size-11 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground"
    >
      <Moon size={18} className="dark:hidden" />
      <Sun size={18} className="hidden dark:block" />
    </button>
  );
});

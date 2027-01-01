"use client";

import { usePathname } from "next/navigation";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import type { ComponentProps } from "react";
import { isPrintPath } from "@/constants/path";

export default function ThemeProvider({
  children,
  ...props
}: ComponentProps<typeof NextThemesProvider>) {
  const pathName = usePathname();

  // 이력서는 인쇄용이라 light로 고정한다. forcedTheme은 저장된 설정을 덮어쓰지 않는다.
  return (
    <NextThemesProvider
      {...props}
      forcedTheme={isPrintPath(pathName) ? "light" : undefined}
    >
      <ThemeColor />
      {children}
    </NextThemesProvider>
  );
}

// app/globals.css의 --background와 같은 색. 브라우저가 CSS 변수를 읽지 못하는 자리라 값을 옮겨 적는다.
const THEME_COLOR = { light: "#ffffff", dark: "#09090b" } as const;

/**
 * 휴대폰의 상태 표시줄을 페이지 바탕과 같은 색으로 칠한다.
 * layout.tsx의 viewport.themeColor는 기기 설정만 따라가서, 헤더에서 테마를 바꾸면 표시줄만 다른 색으로 남는다.
 */
function ThemeColor() {
  const { forcedTheme, resolvedTheme } = useTheme();
  const theme = forcedTheme ?? resolvedTheme;
  if (theme !== "light" && theme !== "dark") return null;
  return <meta name="theme-color" content={THEME_COLOR[theme]} />;
}

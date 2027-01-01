import { GoogleTagManager } from "@next/third-parties/google";
import { uniq } from "es-toolkit";
import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SidebarShell } from "@/components/layout/sidebar-shell";
import SiteLayout from "@/components/layout/site-layout";
import { createAlternateLinks } from "@/components/seo/utils";
import AppSidebar from "@/components/sidebar/app-sidebar";
import { URL_HASH } from "@/constants/path";
import {
  AUTHOR_NAME,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_TITLE,
  SITE_URL,
} from "@/constants/site";
import { getFrontMatterList } from "@/lib/posts";
import ThemeProvider from "@/provider/theme-provider";
import { UsedTagsProvider } from "@/provider/used-tags-provider";
import "./globals.css";

// Google Fonts 한글은 unicode-range 조각으로 쪼개져 로딩 중 글자별로 굵기가 갈려 보여, 단일 가변 폰트를 self-host한다.
// 원본은 2MB라 쓰는 글자만 남긴 파일을 scripts/subset-font.mjs가 dev와 build 앞에서 만든다.
// weight 범위를 명시하지 않으면 WebKit에서 굵기가 잘못 렌더링된다.
const pretendard = localFont({
  src: "../assets/fonts/PretendardVariable.subset.woff2",
  weight: "400 800",
  variable: "--font-pretendard",
  display: "swap",
  // 먼저 받게 하면 CSS와 대역폭을 나눠 써 느린 휴대폰의 첫 화면이 0.2초 늦어진다. 폰트가 오는 때는 거의 같다.
  preload: false,
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  // 코드가 있는 글에서만 쓴다. 미리 받게 하면 모든 페이지가 받는다.
  preload: false,
});

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  authors: [{ name: AUTHOR_NAME }],
  creator: AUTHOR_NAME,
  publisher: AUTHOR_NAME,
  metadataBase: new URL(SITE_URL),
  alternates: createAlternateLinks("/"),
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

/** 글이 있는 태그만 내비게이션 메뉴에 세운다. (빈 카테고리는 페이지가 없다) */
function usedTags(): string[] {
  return uniq(getFrontMatterList().flatMap((post) => post.categories));
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${pretendard.variable} ${jetBrainsMono.variable}`}
      suppressHydrationWarning
    >
      <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID as string} />
      <body className="font-sans antialiased">
        {/* 사이드바와 헤더 링크를 다 지나지 않고 키보드로 바로 본문에 갈 수 있게 한다. */}
        <a
          href={`#${URL_HASH.MAIN_CONTENT}`}
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:border focus:border-border focus:bg-card focus:px-4 focus:py-2 focus:text-sm print:hidden"
        >
          본문으로 건너뛰기
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <UsedTagsProvider value={usedTags()}>
            <SidebarShell>
              <AppSidebar
                posts={getFrontMatterList().map(({ id, categories }) => ({
                  id,
                  categories,
                }))}
              />
              <SiteLayout>{children}</SiteLayout>
            </SidebarShell>
          </UsedTagsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

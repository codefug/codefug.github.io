import { type LucideIcon, Search } from "lucide-react";
import type { Route } from "next";
import { TAG_LIST, type Tag } from "./categories";
import { PATH } from "./path";

export type NavigationItem = {
  label: string;
  /** 넓은 화면의 툴팁에 라벨과 함께 보인다. */
  description: string;
  /** 좁은 화면의 메뉴 칸에 보이는 짧은 설명. */
  summary: string;
  ariaLabel: string;
  href: Route;
  /** 있으면 라벨 대신 아이콘으로 보인다. */
  icon?: LucideIcon;
  /** 카테고리 페이지 링크. 이 태그의 글이 없으면 메뉴에서 뺀다. */
  tag?: Tag;
};

const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    label: "Posts",
    description: "모든 글을 한곳에서",
    summary: "모든 글",
    ariaLabel: "전체 글 페이지로 이동",
    href: PATH.POSTS,
  },
  {
    label: "Series",
    description: "하나의 주제를 여러 편으로 나눠 쓴 글",
    summary: "이어지는 글",
    ariaLabel: "시리즈 목록 페이지로 이동",
    href: PATH.SERIES,
  },
  {
    label: "Me",
    description: "기술 밖에서 생각하고 겪은 것",
    summary: "기술 밖의 글",
    ariaLabel: "Me 글 목록으로 이동",
    tag: TAG_LIST.ME,
    href: PATH.CATEGORY_DETAIL(TAG_LIST.ME),
  },
  {
    label: "Play",
    description: "글을 읽다가 잠깐 쉬어 가는 곳",
    summary: "잠깐 쉬어 가기",
    ariaLabel: "놀이 페이지로 이동",
    href: PATH.PLAY,
  },
  {
    label: "About",
    description: "저를 소개하는 페이지와 QR 명함",
    summary: "소개와 QR 명함",
    ariaLabel: "소개 페이지로 이동",
    href: PATH.ABOUT,
  },
  {
    label: "Career",
    description: "경력과 성과를 한곳에",
    summary: "이력서",
    ariaLabel: "이력서 페이지로 이동",
    href: PATH.RESUME,
  },
  {
    label: "Search",
    description: "제목, 요약, 카테고리로 글 찾기 (⌘K, Ctrl+K)",
    summary: "글 찾기",
    ariaLabel: "검색 페이지로 이동",
    icon: Search,
    href: PATH.SEARCH,
  },
];

/** 글이 없는 태그는 카테고리 페이지가 생성되지 않으므로(generateStaticParams) 메뉴에서도 빼야 404로 떨어지지 않는다. */
export function getNavigationItems(usedTags: string[]): NavigationItem[] {
  return NAVIGATION_ITEMS.filter(
    (item) => item.tag === undefined || usedTags.includes(item.tag),
  );
}

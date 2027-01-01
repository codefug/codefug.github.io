import type { ConstantMap } from "@/types/constant";

/**
 * sessionStorage에 쓰는 이름. 사이트의 모든 페이지가 한 저장소를 나눠 써서, 겹치면 서로 덮어쓴다.
 * 이름을 바꾸면 열려 있는 탭에 저장된 값은 읽히지 않는다.
 */
export const SESSION_KEY = {
  /** 마지막에 뽑은 포춘쿠키(lib/daily-cookie.ts). */
  FORTUNE_COOKIE: "fortune-cookie",
  /** 움직임을 이미 보여 준 특별한 날(components/seasonal/occasion-banner.tsx). */
  PLAYED_OCCASION: "occasion-played",
  /** 목록마다 따로 기억하는 보기 방식(hooks/use-view-mode.ts). */
  VIEW_MODE: (listName: string) => `post-view-mode:${listName}`,
} as const satisfies ConstantMap<string>;

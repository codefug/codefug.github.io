import type { Route } from "next";
import { PATH } from "./path";

export type PlayItem = {
  name: string;
  description: string;
  href: Route;
  /** public/images/play 아래의 파일 이름. */
  image: string;
};

/** 놀이 페이지에 놓이는 순서. 하나를 더하면 목록과 사이트맵에 함께 들어간다. */
export const PLAY = {
  ladder: {
    name: "사다리타기",
    description: "사다리를 만들고 링크로 보내면 모두 같은 사다리를 봅니다.",
    href: PATH.PLAY_LADDER,
    image: "ladder",
  },
  roulette: {
    name: "룰렛",
    description: "점심 메뉴처럼 정하기 어려운 것을 대신 골라 줍니다.",
    href: PATH.PLAY_ROULETTE,
    image: "ferris-wheel",
  },
  marbles: {
    name: "구슬 경주",
    description: "이름을 적은 구슬을 굴려 당첨자나 순서를 정합니다.",
    href: PATH.PLAY_MARBLES,
    image: "chequered-flag",
  },
  fortuneCookie: {
    name: "포춘쿠키",
    description: "쿠키를 하나 골라 깨면 오늘의 운세가 나옵니다.",
    href: PATH.PLAY_FORTUNE_COOKIE,
    image: "fortune-cookie",
  },
} satisfies Record<string, PlayItem>;

/** 사다리와 룰렛의 입력 칸 하나에 적을 수 있는 글자 수. 그림 위에 한 줄로 들어가는 길이다. */
export const MAX_ENTRY_LENGTH = 12;

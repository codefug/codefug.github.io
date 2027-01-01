import type { ConstantMap } from "@/types/constant";

/** 자바스크립트에서 묻는 화면 조건. 모양만 바꾸는 일은 Tailwind의 lg:, pointer-coarse:, motion-reduce:로 한다. */
export const MEDIA_QUERY = {
  /** Tailwind의 lg(1024px)보다 좁은 화면. 사이드바 대신 모바일 메뉴를 연다. */
  BELOW_LG: "(max-width: 1023px)",
  /** 손가락으로 누르는 기기. */
  TOUCH: "(pointer: coarse)",
  REDUCED_MOTION: "(prefers-reduced-motion: reduce)",
} as const satisfies ConstantMap<`(${string})`>;

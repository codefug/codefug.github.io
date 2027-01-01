import { MEDIA_QUERY } from "@/constants/media-query";

/**
 * 움직임 줄이기 설정을 켰는지, 움직이기 바로 전에 묻는다.
 * @mantine/hooks의 useReducedMotion은 첫 렌더에서 늘 false라, 뜨자마자 움직이는 것에는 한 박자 늦다.
 */
export const isReducedMotion = () =>
  window.matchMedia(MEDIA_QUERY.REDUCED_MOTION).matches;

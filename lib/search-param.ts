import type { URL_PARAM } from "@/constants/path";

type UrlParam = (typeof URL_PARAM)[keyof typeof URL_PARAM];

/**
 * 주소의 ? 뒤에 고른 값을 적어 둔다. null이면 지운다.
 * 방문 기록을 늘리지 않으므로 뒤로 가기는 바꾸기 전 상태가 아니라 앞 페이지로 간다.
 */
export function replaceSearchParam(name: UrlParam, value: string | null) {
  const url = new URL(window.location.href);
  if (value === null) url.searchParams.delete(name);
  else url.searchParams.set(name, value);
  window.history.replaceState(null, "", url);
}

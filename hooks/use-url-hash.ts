import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

/**
 * 주소의 # 뒤. 서버로 보내지지 않는 자리라 이름처럼 남기고 싶지 않은 값을 담기 좋다.
 * @mantine/hooks의 useHash는 방문 기록을 바꿔 쓰거나 #까지 지우는 방법이 없다.
 */
export function useUrlHash(): string {
  return useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1),
    () => "",
  );
}

/** 뒤로 가기로 앞 화면에 돌아올 수 있게 방문 기록을 하나 쌓는다. replace면 지금 기록을 바꾼다. */
export function setUrlHash(hash: string, { replace = false } = {}) {
  const url = hash === "" ? window.location.pathname : `#${hash}`;
  if (replace) window.history.replaceState(null, "", url);
  else window.history.pushState(null, "", url);
  // 기록만 바꾸면 브라우저가 알려 주지 않는다.
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

import { useEffect, useState } from "react";

type ScrollDirection = "up" | "down" | "top";

/** 이보다 적게(px) 움직인 것은 방향으로 치지 않는다. 손가락이 떨리거나 글이 조금 밀린 것이다. */
const MIN_DELTA = 4;

/**
 * 지금 어느 쪽으로 스크롤하는지. 맨 위(topOffset 이내)에서는 "top"이다.
 * 방향이 바뀔 때만 다시 그리므로 스크롤하는 동안 React가 하는 일이 없다.
 * @mantine/hooks의 useScrollDirection은 1px만 움직여도, iOS에서 맨 아래가 튕겨도 방향이 바뀐 것으로 본다.
 */
export function useScrollDirection(topOffset = 0): ScrollDirection {
  const [direction, setDirection] = useState<ScrollDirection>("top");

  useEffect(() => {
    let previous = window.scrollY;
    const update = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      // iOS는 맨 아래에서 더 당겼다가 되돌아온다. 되돌아오는 것을 위로 올린 것으로 보지 않는다.
      const current = Math.min(window.scrollY, scrollHeight - clientHeight);
      if (current <= topOffset) {
        setDirection("top");
        previous = current;
        return;
      }
      if (Math.abs(current - previous) < MIN_DELTA) return;
      setDirection(current < previous ? "up" : "down");
      previous = current;
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [topOffset]);

  return direction;
}

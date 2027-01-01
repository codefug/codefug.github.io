import type { PointerEvent } from "react";

/**
 * 마우스를 따라 기우는 각도를 CSS 변수(--tilt-x, --tilt-y)로 적는다. 돌려주는 것을 요소에 펼쳐 붙이고, 기울 자식의 CSS에서 읽는다.
 * @mantine/hooks의 useTilt는 각도를 state로 줘서 움직일 때마다 다시 그리고, 안드로이드에서는 기기 기울기까지 계속 받는다.
 */
export function useTilt(maxDegree: number) {
  const tilt = (element: HTMLElement, x: number, y: number) => {
    element.style.setProperty("--tilt-x", `${x}deg`);
    element.style.setProperty("--tilt-y", `${y}deg`);
  };

  return {
    onPointerMove: ({
      currentTarget,
      pointerType,
      clientX,
      clientY,
    }: PointerEvent<HTMLElement>) => {
      if (pointerType !== "mouse") return;
      const box = currentTarget.getBoundingClientRect();
      const x = (clientX - box.left) / box.width - 0.5;
      const y = (clientY - box.top) / box.height - 0.5;
      tilt(currentTarget, -y * 2 * maxDegree, x * 2 * maxDegree);
    },
    onPointerLeave: ({ currentTarget }: PointerEvent<HTMLElement>) =>
      tilt(currentTarget, 0, 0),
  };
}

import { type ReactNode, ViewTransition } from "react";

/**
 * 페이지를 옮길 때 앞 화면은 빠르게 빠지고 새 화면이 살짝 올라오며 나타난다. 모양은 app/globals.css에 있다.
 * 레이아웃은 이동해도 그대로 남아 움직임이 생기지 않으므로 page.tsx마다 감싼다.
 * React는 HTML 요소 안에 든 ViewTransition의 enter와 exit를 건너뛴다. 그래서 page.tsx와 그 위 레이아웃에서 가장 바깥에 둔다.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}

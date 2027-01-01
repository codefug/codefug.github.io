import { createPortal } from "react-dom";

/** 누른 것을 받아 오는 동안 화면 맨 위에 보이는 막대. 바로 끝나면 나타나지 않는다(app/globals.css의 loading-bar). */
export function LoadingBar({ label }: { label: string }) {
  // 부른 자리나 그 바깥에 움직임이 걸려 있으면 fixed가 화면이 아니라 그 요소를 기준으로 잡힌다.
  return createPortal(
    <span role="status" className="loading-bar bg-primary">
      <span className="sr-only">{label}</span>
    </span>,
    document.body,
  );
}

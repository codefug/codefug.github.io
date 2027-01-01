import { useEffect, useEffectEvent } from "react";

/**
 * 겹쳐 뜬 화면을 안드로이드의 뒤로 가기로 닫는다. 없으면 뒤로 가기에 페이지까지 떠나 버린다.
 * Base UI는 Drawer(components/ui/bottom-sheet.tsx)에서만 뒤로 가기를 처리하므로, 그러지 못하는 Dialog에 쓴다.
 * Escape는 Dialog가 맡는다.
 */
export function useCloseRequest(isOpen: boolean, onClose: () => void) {
  const handleClose = useEffectEvent(onClose);

  useEffect(() => {
    // Safari에는 아직 없다. 뒤로 가기로 창을 닫는 기기가 아니라 없어도 된다.
    if (!isOpen || typeof CloseWatcher === "undefined") return;

    const watcher = new CloseWatcher();
    watcher.addEventListener("close", () => handleClose());
    return () => watcher.destroy();
  }, [isOpen]);
}

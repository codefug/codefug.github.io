import { useEffect } from "react";

/**
 * 켜 둔 동안 화면이 꺼지지 않게 한다. QR을 보여 주는 사이에 어두워지면 다시 켜야 해서 번거롭다.
 * react-screen-wake-lock(3.1.1)은 허락을 기다리는 사이에 닫으면 풀지 못해 화면이 계속 켜져 있다.
 */
export function useWakeLock(isActive: boolean) {
  useEffect(() => {
    if (!isActive || !("wakeLock" in navigator)) return;

    let lock: WakeLockSentinel | undefined;
    let isDone = false;
    const request = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const next = await navigator.wakeLock.request("screen");
        // 기다리는 사이에 닫았거나 또 걸었으면, 놓친 것이 남아 화면이 계속 켜져 있지 않게 앞의 것을 푼다.
        const unused = isDone ? next : lock;
        if (!isDone) lock = next;
        await unused?.release();
      } catch {
        // 배터리 절약 모드에서는 거절된다. 화면이 평소처럼 꺼질 뿐이다.
      }
    };

    request();
    // 다른 앱에 다녀오면 풀리므로 돌아올 때 다시 건다.
    document.addEventListener("visibilitychange", request);
    return () => {
      isDone = true;
      document.removeEventListener("visibilitychange", request);
      lock?.release();
    };
  }, [isActive]);
}

"use client";

import { type ComponentType, useEffect, useState } from "react";
import type { ToasterProps } from "sonner";

const TOAST_MS = 3000;

type Toaster = ComponentType<ToasterProps>;

/** 받은 것을 ToastHost에 넘긴다. 처음에 받지 못했어도 다음 알림 때 다시 받아 자리를 세운다. */
let mountToaster: ((toaster: Toaster) => void) | undefined;

/** 첫 화면에 필요 없는 9.5KB(gzip)라, 화면을 다 그린 뒤에 받아 둔다. */
async function loadSonner() {
  const sonner = await import("sonner");
  mountToaster?.(sonner.Toaster);
  return sonner;
}

/** 방금 누른 일이 어떻게 됐는지 화면 아래에 잠깐 알린다. 누른 자리에서 결과가 바로 보이면 쓰지 않는다. */
export async function showToast(message: string) {
  try {
    const { toast } = await loadSonner();
    toast(message);
  } catch {
    // 알림을 그리는 파일마저 받지 못했다. 누른 일 자체에는 영향이 없다.
  }
}

/** 토스트가 뜨는 자리. 사이트에 하나만 둔다(components/layout/site-layout.tsx). */
export function ToastHost() {
  const [Toaster, setToaster] = useState<Toaster>();

  useEffect(() => {
    mountToaster = (toaster) => setToaster(() => toaster);
    loadSonner().catch(() => {});
    return () => {
      mountToaster = undefined;
    };
  }, []);

  if (!Toaster) return null;
  return (
    <Toaster
      position="bottom-center"
      duration={TOAST_MS}
      visibleToasts={1}
      containerAriaLabel="알림"
      mobileOffset={{
        bottom: "calc(1.25rem + env(safe-area-inset-bottom))",
      }}
      className="flex justify-center print:hidden"
      toastOptions={{
        unstyled: true,
        className:
          "inset-x-0 mx-auto w-fit! max-w-full rounded-3xl bg-foreground px-5 py-3 text-center font-medium text-background text-sm shadow-lg",
      }}
    />
  );
}

"use client";

import { Drawer } from "@base-ui/react/drawer";
import { X } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type BottomSheetProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  className?: string;
  children: ReactNode;
};

/**
 * 아래에서 올라오는 창. 손가락으로 끌어 내리거나 튕기면 닫힌다. 넓은 화면에서도 가운데 아래에서 올라온다.
 * 안드로이드의 뒤로 가기와 Escape로 닫히는 것도 Drawer가 맡는다.
 * 라이브러리가 커서 lazy-bottom-sheet.tsx로 불러 처음 열 때 받는다. 움직임은 app/globals.css에 있다.
 */
export default function BottomSheet({
  isOpen,
  onClose,
  title,
  description,
  className,
  children,
}: BottomSheetProps) {
  // 처음부터 열린 채로 그리면 올라오는 움직임이 없다. 닫힌 채로 한 번 그린 뒤에 연다.
  const [isReady, setIsReady] = useState(false);
  // biome-ignore lint/nursery/useReactCompiler: 두 번 나눠 그리는 것이 목적이다.
  useEffect(() => setIsReady(true), []);

  return (
    <Drawer.Root
      open={isOpen && isReady}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Drawer.Portal>
        <Drawer.Backdrop className="sheet-backdrop" />
        <Drawer.Viewport className="fixed inset-0 z-50 flex items-end justify-center">
          <Drawer.Popup
            className={cn(
              "sheet flex max-h-[88dvh] w-full max-w-lg flex-col rounded-t-3xl border border-border border-b-0 bg-card text-card-foreground outline-none",
              className,
            )}
          >
            <span
              aria-hidden="true"
              className="mx-auto mt-3 h-1.25 w-10 shrink-0 rounded-full bg-foreground/15"
            />
            <div className="flex shrink-0 items-start justify-between gap-4 px-6 pt-4 pb-3">
              <div>
                <Drawer.Title className="font-bold text-xl tracking-tight">
                  {title}
                </Drawer.Title>
                {description && (
                  <Drawer.Description className="mt-1 text-muted-foreground text-sm">
                    {description}
                  </Drawer.Description>
                )}
              </div>
              <Drawer.Close
                aria-label={`${title} 닫기`}
                className="-mt-2 -mr-2 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-5" />
              </Drawer.Close>
            </div>
            <Drawer.Content className="min-h-0 overflow-y-auto overscroll-contain px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
              {children}
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

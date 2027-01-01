"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { useCloseRequest } from "@/hooks/use-close-request";
import { cn } from "@/lib/utils";

export type OverlayModalProps = {
  children: ReactNode;
  onClose: () => void;
  className?: string;
};

/** Escape, 바깥 클릭, 포커스 가두기, 스크롤 잠금은 Base UI의 Dialog가 맡는다. lazy-overlay-modal.tsx로 불러 처음 열 때 받는다. */
export default function OverlayModal({
  children,
  onClose,
  className,
}: OverlayModalProps) {
  // Dialog는 Escape만 안다. 안드로이드에서 뒤로 가기를 눌러도 글을 떠나지 않고 닫히게 한다.
  useCloseRequest(true, onClose);

  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fade-in-0 fixed inset-0 z-50 animate-in bg-black/75 duration-200" />
        <Dialog.Popup className="fade-in-0 zoom-in-95 fixed top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 animate-in outline-none duration-200">
          <Dialog.Title className="sr-only">크게 보기</Dialog.Title>
          {/* 내용을 가로로 밀어도 닫기 버튼은 제자리에 있게 스크롤 영역 밖에 둔다. */}
          <Dialog.Close
            className="absolute top-2 right-2 z-10 flex size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-card/90 text-muted-foreground transition-colors hover:text-foreground"
            aria-label="닫기"
          >
            <X className="size-5" />
          </Dialog.Close>
          <div
            className={cn(
              "max-h-[90vh] max-w-[90vw] overflow-auto rounded-lg",
              className,
            )}
          >
            {children}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

"use client";

import { useClipboard } from "@mantine/hooks";
import { Check, Copy, Maximize2 } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { showToast } from "../ui/toast";
import { LazyOverlayModal, preloadOverlayModal } from "./lazy-overlay-modal";

type CodeOverlayProps = {
  children?: ReactNode;
  className?: string;
};

/** 코드 블록은 두 테마 모두 어두운 바탕이라 버튼도 흰색으로 고정한다. */
const BUTTON_CLASS =
  "flex size-8 cursor-pointer items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-white/30 pointer-coarse:size-11";

const COPIED_MS = 1500;

export default function CodeOverlay({ children, className }: CodeOverlayProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const preRef = useRef<HTMLPreElement>(null);

  return (
    <>
      <div className="group relative">
        <pre
          ref={preRef}
          // 터치 화면에서는 버튼이 늘 보이므로 첫 줄 위에 버튼 자리를 낸다.
          className={cn(className, "pointer-coarse:pt-14")}
        >
          {children}
        </pre>
        {/* 마우스를 올리거나 키보드로 들어왔을 때만 보인다. 올릴 마우스가 없는 터치 화면에서는 늘 보인다. */}
        <div className="absolute top-2 right-2 flex gap-1 opacity-0 pointer-coarse:opacity-100 transition-opacity focus-within:opacity-100 group-hover:opacity-100">
          <CopyButton getText={() => preRef.current?.textContent ?? ""} />
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            {...preloadOverlayModal}
            className={BUTTON_CLASS}
            aria-label="코드 크게 보기"
          >
            <Maximize2 className="size-4" />
          </button>
        </div>
      </div>
      {isModalOpen && (
        <LazyOverlayModal
          onClose={() => setIsModalOpen(false)}
          className="w-[90vw]"
        >
          <pre
            className={`${className ?? ""} m-0! max-h-[90vh] overflow-auto rounded-lg! p-6`}
          >
            {children}
          </pre>
        </LazyOverlayModal>
      )}
    </>
  );
}

function CopyButton({ getText }: { getText: () => string }) {
  const { copy, copied, error } = useClipboard({ timeout: COPIED_MS });
  useEffect(() => {
    if (error) showToast("복사하지 못했습니다. 길게 눌러 복사해 주세요.");
  }, [error]);
  const Icon = copied ? Check : Copy;

  return (
    <button
      type="button"
      onClick={() => copy(getText().trimEnd())}
      className={BUTTON_CLASS}
      aria-label={copied ? "복사했습니다" : "코드 복사"}
    >
      <Icon className="size-4" />
    </button>
  );
}

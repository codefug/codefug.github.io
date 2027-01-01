"use client";

import Image from "next/image";
import { useState } from "react";
import { parseAlt } from "@/lib/image-alt";
import { cn } from "@/lib/utils";
import { LazyOverlayModal, preloadOverlayModal } from "./lazy-overlay-modal";

type ImageOverlayProps = {
  src?: string;
  alt?: string;
  className?: string;
  /** 원본 크기(px). 이미지가 오기 전에 자리를 잡는 데 쓴다. */
  width?: number;
  height?: number;
  loading?: "eager" | "lazy";
};

// 뱃지는 한 줄에 늘어놓는 용도라 block 버튼으로 감싸면 세로로 쌓여 표가 망가진다.
function isInlineBadge(src: string): boolean {
  return src.startsWith("https://img.shields.io/");
}

export default function ImageOverlay({
  src,
  alt,
  className,
  width: naturalWidth,
  height: naturalHeight,
  loading,
}: ImageOverlayProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!src) return null;

  const { label, width = naturalWidth } = parseAlt(alt);
  const ratio =
    naturalWidth && naturalHeight ? naturalHeight / naturalWidth : undefined;
  const height = width && ratio ? Math.round(width * ratio) : undefined;
  const isLandscape = ratio !== undefined && ratio < 1;

  if (isInlineBadge(src)) {
    return (
      // biome-ignore lint/performance/noImgElement: 바깥 주소라 크기를 모른다
      <img
        src={src}
        alt={alt ?? ""}
        className={`mr-1 inline-block align-middle ${className ?? ""}`}
      />
    );
  }

  return (
    <>
      {/* img에 onClick만 달면 키보드로 열 수 없어 button으로 감싼다. */}
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        {...preloadOverlayModal}
        className="block max-w-full cursor-zoom-in"
        aria-label={label ? `${label} 크게 보기` : "이미지 크게 보기"}
      >
        <Image
          src={src}
          alt={label ?? ""}
          width={width}
          height={height}
          loading={loading}
          // 바탕이 흰 화면 캡처는 테두리가 없으면 어디까지가 그림인지 보이지 않는다.
          className={cn("rounded-md border border-border", className)}
        />
      </button>
      {isModalOpen && (
        <LazyOverlayModal
          onClose={() => setIsModalOpen(false)}
          className="bg-card p-2"
        >
          {/* biome-ignore lint/performance/noImgElement: 원본 비율대로 화면에 맞춰 늘고 줄어야 한다 */}
          <img
            src={src}
            alt={label ?? ""}
            className={cn(
              "max-h-[85vh] max-w-[85vw] rounded object-contain",
              // 세로로 든 휴대폰에서는 화면 폭에 맞추면 본문에 있던 크기보다 작다. 가로로 밀어 보게 한다.
              isLandscape && "max-sm:w-[180vw] max-sm:max-w-none",
            )}
          />
        </LazyOverlayModal>
      )}
    </>
  );
}

"use client";

import { useIntersection } from "@mantine/hooks";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { isReducedMotion } from "@/lib/reduced-motion";
import { cn } from "@/lib/utils";
import { showToast } from "../ui/toast";

/** 영상이 이만큼 보이면 재생한다. 글을 읽느라 스치는 동안에는 받지 않는다. */
const VISIBLE_RATIO = 0.4;

type MotionVideoProps = {
  src: string;
  /** 재생하기 전, 움직임을 줄인 화면, 영상을 받지 못했을 때 보이는 그림. */
  poster: string;
  label?: string;
  width: number;
  height: number;
  className?: string;
};

/**
 * 소리 없이 반복하는 짧은 화면 녹화.
 * 움직이는 webp는 멈출 수 없고 화면 밖에서도 받는다. 영상은 보일 때 받아 재생하고, 읽는 사람이 멈출 수 있다.
 */
export function MotionVideo({
  src,
  poster,
  label,
  width,
  height,
  className,
}: MotionVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isStoppedByReader = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const { ref: frameRef, entry } = useIntersection({
    threshold: VISIBLE_RATIO,
  });
  const isVisible = entry?.isIntersecting ?? false;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!isVisible) {
      video.pause();
      return;
    }
    if (isStoppedByReader.current || isReducedMotion()) return;
    // 저전력 모드처럼 브라우저가 막으면 그림이 그대로 남고, 버튼으로 재생할 수 있다.
    // Safari는 받지 못한 영상도 재생 중이라고 하므로 멈춘 상태로 되돌린다.
    video.play().catch(() => video.pause());
  }, [isVisible]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    isStoppedByReader.current = !video.paused;
    if (!video.paused) {
      video.pause();
      return;
    }
    // 한 번 받지 못한 영상은 처음부터 다시 받게 해야 재생된다.
    if (video.error) video.load();
    video.play().catch((error: DOMException) => {
      // 재생하자마자 화면 밖으로 나가 멈춘 것은 실패가 아니다.
      if (error.name === "AbortError") return;
      video.pause();
      showToast("영상을 불러오지 못했어요. 다시 눌러 주세요.");
    });
  };

  return (
    <span
      ref={frameRef}
      className="relative block max-w-full"
      style={{ width }}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        width={width}
        height={height}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className={cn(
          "h-auto w-full rounded-md border border-border",
          className,
        )}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={isPlaying ? "영상 멈추기" : "영상 재생하기"}
        className="absolute right-2 bottom-2 flex size-9 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 pointer-coarse:size-11 print:hidden"
      >
        {isPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
      </button>
    </span>
  );
}

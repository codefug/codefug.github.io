"use client";

import Image from "next/image";
import { useRef } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { IMAGE, IMAGE_SIZE } from "@/constants/image";
import { SECRET_EFFECT, SECRET_PRESS_COUNT } from "@/constants/seasons";
import { useTilt } from "@/hooks/use-tilt";
import { cn } from "@/lib/utils";
import { playEffect } from "./play-effect";
import { UpcomingSheet } from "./upcoming-sheet";
import { useToday, useTodayFigure } from "./use-today-figure";

/** 포인터가 그림 끝에 있을 때 기우는 각도. */
const MAX_TILT_DEG = 18;

/** 홈 머리에 놓이는 3D 그림. 계절마다, 특별한 날마다 바뀐다. 포인터를 따라 기울고 누르면 튀어 오른다. */
export function TodayFigure({ className }: { className?: string }) {
  const today = useToday();
  const figure = useTodayFigure();
  const pressCountRef = useRef(0);
  const imageRef = useRef<HTMLImageElement>(null);
  const tilt = useTilt(MAX_TILT_DEG);

  const handleClick = () => {
    if (!figure) return;
    const image = imageRef.current;
    image?.classList.remove("figure-hop");
    // 연달아 눌러도 처음부터 다시 튀게 한다.
    void image?.offsetWidth;
    image?.classList.add("figure-hop");
    pressCountRef.current += 1;
    if (pressCountRef.current % SECRET_PRESS_COUNT === 0) {
      playEffect(SECRET_EFFECT, { isForced: true });
      return;
    }
    playEffect(figure.effect);
  };

  return (
    // HTML은 오늘이 며칠인지 모른다. 그림이 와도 글이 밀리지 않게 자리부터 잡는다.
    <div className={cn("relative print:hidden", className)}>
      {figure ? (
        <button
          type="button"
          onClick={handleClick}
          {...tilt}
          aria-label={figure.action}
          className="figure relative block size-full cursor-pointer rounded-3xl"
        >
          <span aria-hidden="true" className="figure-shadow" />
          <Image
            ref={imageRef}
            src={IMAGE.SEASONAL(figure.image)}
            alt=""
            {...IMAGE_SIZE.FIGURE}
            loading="eager"
            draggable={false}
            className="figure-image relative size-full"
          />
        </button>
      ) : (
        <Skeleton className="absolute inset-[12%] rounded-full" />
      )}
      {/* 자리를 차지하지 않게 그림 아래 여백에 띄운다. */}
      {today && (
        <UpcomingSheet
          today={today}
          className="absolute top-full right-0 mt-0.5 md:right-1/2 md:mt-3 md:translate-x-1/2"
        />
      )}
    </div>
  );
}

"use client";

import Image from "next/image";
import { IMAGE } from "@/constants/image";
import { useTodayFigure } from "./use-today-figure";

/** 특별한 날에 헤더 이름 옆에 놓이는 작은 그림. 글로 바로 들어온 사람도 홈에 가 보고 싶게 한다. */
export function OccasionMark() {
  const today = useTodayFigure();
  if (!today?.occasionId) return null;

  return (
    <Image
      src={IMAGE.SEASONAL(today.image)}
      alt=""
      width={24}
      height={24}
      loading="eager"
      className="ml-1.5 size-6"
    />
  );
}

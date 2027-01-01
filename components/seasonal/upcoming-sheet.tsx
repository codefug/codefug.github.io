"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  LazyBottomSheet,
  preloadBottomSheet,
} from "@/components/ui/lazy-bottom-sheet";
import { IMAGE } from "@/constants/image";
import { playEffect } from "./play-effect";
import {
  listUpcomingOccasions,
  type UpcomingOccasion,
} from "./upcoming-occasions";

const DATE_FORMAT = new Intl.DateTimeFormat("ko-KR", {
  month: "long",
  day: "numeric",
  weekday: "short",
});

/** 가장 가까운 날까지 남은 일수. 누르면 1년 동안 오는 날들이 아래에서 올라온다. */
export function UpcomingSheet({
  today,
  className,
}: {
  today: string;
  className?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const upcoming = useMemo(() => listUpcomingOccasions(today), [today]);
  const next = upcoming[0];
  if (!next) return null;

  return (
    <div className={className}>
      <button
        type="button"
        {...preloadBottomSheet}
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        // 글자는 작게 두고 누르는 자리만 위아래로 넓힌다.
        className="press relative cursor-pointer whitespace-nowrap before:absolute before:inset-x-0 before:-inset-y-2.5 rounded-full px-2 py-1 text-muted-foreground text-xs hover:bg-muted hover:text-foreground"
      >
        {next.name}까지 {next.daysLeft}일
      </button>
      <LazyBottomSheet
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="다가오는 날"
        description="이날 들르시면 홈이 조금 달라집니다. 누르면 미리 볼 수 있습니다."
      >
        <ul className="-mx-3">
          {upcoming.map((item) => (
            <li key={item.id}>
              <UpcomingItem item={item} />
            </li>
          ))}
        </ul>
      </LazyBottomSheet>
    </div>
  );
}

function UpcomingItem({ item }: { item: UpcomingOccasion }) {
  const { name, occasion, date, daysLeft } = item;
  return (
    <button
      type="button"
      onClick={() => playEffect(occasion.effect)}
      aria-label={`${name}, ${occasion.action}`}
      className="press flex w-full cursor-pointer items-center gap-4 rounded-xl px-3 py-2.5 text-left hover:bg-muted"
    >
      <Image
        src={IMAGE.SEASONAL(occasion.image)}
        alt=""
        width={44}
        height={44}
        className="size-11 shrink-0"
      />
      <span className="flex-1">
        <span className="block font-semibold">{name}</span>
        <span className="block text-muted-foreground text-sm">
          {DATE_FORMAT.format(date)}
        </span>
      </span>
      <span className="text-muted-foreground text-sm tabular-nums">
        {daysLeft}일 뒤
      </span>
    </button>
  );
}

"use client";

import { useDocumentVisibility } from "@mantine/hooks";
import { useEffect } from "react";
import { OCCASIONS, type SeasonalEffect } from "@/constants/seasons";
import { SESSION_KEY } from "@/constants/storage";
import { playEffect } from "./play-effect";
import { useTodayFigure } from "./use-today-figure";

/** 특별한 날에만 나온다. 평소에는 아무 자리도 차지하지 않으므로 스켈레톤을 두지 않는다. */
export function OccasionBanner() {
  const today = useTodayFigure();
  if (!today?.occasionId) return null;
  const occasion = OCCASIONS[today.occasionId];

  return (
    <aside
      // 오늘과 상관없는 인사말이 검색 결과에 섞이지 않게 한다.
      data-nosnippet
      aria-label="오늘의 인사"
      className="occasion-banner mt-4 flex items-center justify-between gap-4 rounded-xl bg-primary/8 py-3 pr-3 pl-4 print:hidden"
    >
      <p className="text-sm leading-relaxed">
        <strong className="mr-2 font-semibold">{occasion.title}</strong>
        <span className="text-muted-foreground max-sm:block">
          {occasion.message}
        </span>
      </p>
      {/* 좁은 화면에서는 바로 아래 그림을 누르면 같은 일이 생기므로 버튼을 뺀다. */}
      <button
        type="button"
        onClick={() => playEffect(occasion.effect)}
        className="press h-9 shrink-0 cursor-pointer rounded-lg px-3 font-medium text-primary text-sm hover:bg-primary/10 motion-reduce:hidden max-sm:hidden"
      >
        {occasion.action}
      </button>
      <AutoPlay occasion={today.occasionId} effect={occasion.effect} />
    </aside>
  );
}

/** 첫 화면을 다 그리고 눈이 자리를 잡을 만큼 기다린다. */
const AUTO_PLAY_DELAY_MS = 1200;

/** 특별한 날 처음 들어왔을 때 한 번만 저절로 보여 준다. 첫 화면을 다 그린 뒤에 시작한다. */
function AutoPlay({
  occasion,
  effect,
}: {
  occasion: string;
  effect: SeasonalEffect;
}) {
  // 뒤에서 열린 탭이면 보러 올 때까지 기다린다. 아무도 보지 않을 때 끝나 버리지 않게 한다.
  const isVisible = useDocumentVisibility() === "visible";

  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(
      () => autoPlayOnce(occasion, effect),
      AUTO_PLAY_DELAY_MS,
    );
    return () => clearTimeout(timer);
  }, [occasion, effect, isVisible]);

  return null;
}

function autoPlayOnce(occasion: string, effect: SeasonalEffect) {
  try {
    if (sessionStorage.getItem(SESSION_KEY.PLAYED_OCCASION) === occasion)
      return;
    sessionStorage.setItem(SESSION_KEY.PLAYED_OCCASION, occasion);
  } catch {
    // 저장소가 막힌 브라우저에서는 들어올 때마다 보인다.
  }
  playEffect(effect);
}

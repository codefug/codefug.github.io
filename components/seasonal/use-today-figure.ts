import {
  formatISO,
  getHours,
  getMonth,
  getYear,
  isValid,
  parseISO,
} from "date-fns";
import { useSyncExternalStore } from "react";
import { URL_PARAM } from "@/constants/path";
import {
  MONTHS,
  NIGHT,
  OCCASIONS,
  type OccasionId,
  type SeasonalFigure,
} from "@/constants/seasons";
import { findOccasion } from "@/lib/occasion-dates";

type TodayFigure = SeasonalFigure & {
  /** 특별한 날의 이름. 평소에는 null이다. */
  occasionId: OccasionId | null;
};

/** 이 시각 전까지는 밤으로 본다. */
const NIGHT_END_HOUR = 5;

/** 탭을 열어 둔 채 다음 날 돌아와도 그날 것이 보인다. */
function subscribe(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

/** 미리 보려고 주소에 붙인 날(URL_PARAM.TODAY). 없는 날이면 무시한다. */
function readPickedDate(): Date | undefined {
  const params = new URLSearchParams(window.location.search);
  const picked = params.get(URL_PARAM.TODAY);
  if (!picked) return undefined;
  return [`${getYear(new Date())}-${picked}`, picked]
    .map((text) => parseISO(text))
    .find(isValid);
}

const readToday = () =>
  formatISO(readPickedDate() ?? new Date(), { representation: "date" });

const readIsNight = () =>
  !readPickedDate() && getHours(new Date()) < NIGHT_END_HOUR;

/**
 * 보는 사람의 오늘(YYYY-MM-DD). HTML은 빌드한 날에 만들어 두므로 거기에는 날짜를 적지 않는다.
 * 그동안은 undefined이고, 부르는 쪽은 스켈레톤을 보인다.
 */
export function useToday(): string | undefined {
  return useSyncExternalStore(subscribe, readToday, () => undefined);
}

export function useTodayFigure(): TodayFigure | null {
  const today = useToday();
  const isNight = useSyncExternalStore(subscribe, readIsNight, () => false);
  if (!today) return null;

  const date = parseISO(today);
  const occasionId = findOccasion(date);
  if (occasionId) return { ...OCCASIONS[occasionId], occasionId };
  return { ...(isNight ? NIGHT : MONTHS[getMonth(date)]), occasionId: null };
}

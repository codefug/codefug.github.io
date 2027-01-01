import { addDays, format, parseISO } from "date-fns";
import { OCCASIONS, type Occasion, type OccasionId } from "@/constants/seasons";
import { findOccasion } from "@/lib/occasion-dates";

export type UpcomingOccasion = {
  id: OccasionId;
  name: string;
  occasion: Occasion;
  /** 남은 일수를 세는 날. */
  date: Date;
  daysLeft: number;
};

/** 윤일이 낀 해에는 다음 해의 같은 날이 366일 뒤다. */
const YEAR_DAYS = 366;

/** 오늘(YYYY-MM-DD) 다음부터 1년 동안 오는 날들. 여러 날 이어지면 첫날(또는 mainDay)만 센다. */
export function listUpcomingOccasions(today: string): UpcomingOccasion[] {
  const start = parseISO(today);
  const found = new Map<OccasionId, UpcomingOccasion>();
  let previousId = findOccasion(start);

  for (let daysLeft = 1; daysLeft <= YEAR_DAYS; daysLeft++) {
    const date = addDays(start, daysLeft);
    const id = findOccasion(date);
    const isFirstDay = id !== previousId;
    previousId = id;
    if (!id || found.has(id)) continue;

    const { name, mainDay }: Occasion = OCCASIONS[id];
    const isCounted = mainDay ? format(date, "MM-dd") === mainDay : isFirstDay;
    if (!name || !isCounted) continue;
    found.set(id, { id, name, occasion: OCCASIONS[id], date, daysLeft });
  }
  return [...found.values()];
}

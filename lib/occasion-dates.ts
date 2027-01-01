import { addDays, format, getDayOfYear, getMonth } from "date-fns";
import { OCCASIONS, type Occasion, type OccasionId } from "@/constants/seasons";

/** 해마다 같은 날(MM-DD)에서 그날의 이름을 찾는 표. 연도가 없어 시간이 지나도 낡지 않는다. */
const FIXED_DAYS: Record<string, OccasionId> = Object.fromEntries(
  Object.entries<Occasion>(OCCASIONS).flatMap(([id, { days }]) =>
    Array.isArray(days)
      ? days.map((day) => [day, id as OccasionId] as const)
      : [],
  ),
);

/**
 * 브라우저에 들어 있는 한국 음력(dangi). date-fns에는 음력이 없고,
 * korean-lunar-calendar는 날짜표를 담아 둔 것이라 2050년까지만 안다.
 */
const LUNAR = new Intl.DateTimeFormat("en-u-ca-dangi", {
  month: "numeric",
  day: "numeric",
});
/** 음력을 모르는 브라우저는 양력으로 답해 1월 1일을 설날로 본다. 그때는 음력 명절만 건너뛴다. */
const HAS_LUNAR = LUNAR.resolvedOptions().calendar === "dangi";
/** 설날은 1월과 2월, 추석은 9월과 10월에만 온다. 나머지 달은 음력을 계산하지 않는다. */
const LUNAR_HOLIDAY_MONTHS = [0, 1, 8, 9];
/** 한 해의 256번째 날. 윤년에는 날짜가 하루 이르다. */
const PROGRAMMERS_DAY = 256;

function toLunarDay(date: Date): string {
  const parts = LUNAR.formatToParts(date);
  const month = parts.find(({ type }) => type === "month")?.value;
  const day = parts.find(({ type }) => type === "day")?.value;
  return `${month}-${day}`;
}

/** 그날의 이름. 특별한 날이 아니면 undefined다. */
export function findOccasion(date: Date): OccasionId | undefined {
  if (HAS_LUNAR && LUNAR_HOLIDAY_MONTHS.includes(getMonth(date))) {
    // 명절은 앞뒤 하루까지 연휴로 본다.
    const nearby = [-1, 0, 1].map((days) => toLunarDay(addDays(date, days)));
    if (nearby.includes("1-1")) return "seollal";
    if (nearby.includes("8-15")) return "chuseok";
  }
  if (getDayOfYear(date) === PROGRAMMERS_DAY) return "programmers-day";
  return FIXED_DAYS[format(date, "MM-dd")];
}

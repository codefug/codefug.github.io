import { parseISO } from "date-fns";
import { sample } from "es-toolkit";
import type { OccasionId } from "@/constants/seasons";
import { SESSION_KEY } from "@/constants/storage";
import {
  DAILY_FORTUNES,
  LUCKY_THINGS,
  QUOTES,
  YEARLY_FORTUNES,
} from "@/content/fortunes";
import { findOccasion } from "./occasion-dates";

/** 한 해의 운세가 나오는 날. */
const YEARLY_OCCASIONS: readonly (OccasionId | undefined)[] = [
  "new-year",
  "seollal",
];

type DailyCookie = {
  /** 깬 날(YYYY-MM-DD). */
  date: string;
  /** 접시에서 고른 자리. */
  spot: number;
  message: string;
  /** 옛 문장일 때만 있다. */
  author?: string;
  thing: string;
  /** 한 해의 운세일 때만 있다. */
  year?: string;
};

type Fortune = Pick<DailyCookie, "message" | "author">;

const toFortune = (message: string): Fortune => ({ message });

type Saved = {
  cookie: DailyCookie;
  /** 이미 읽은 문장. 다 읽을 때까지 같은 문장이 다시 나오지 않는다. */
  read: string[];
};

/** 탭을 닫으면 지워진다. 저장을 막아 둔 브라우저에서는 새로 고칠 때마다 다시 고르게 된다. */
function load(): Saved | null {
  try {
    const saved = JSON.parse(
      sessionStorage.getItem(SESSION_KEY.FORTUNE_COOKIE) ?? "null",
    );
    return saved?.cookie && Array.isArray(saved.read) ? saved : null;
  } catch {
    return null;
  }
}

export function loadCookie(today: string): DailyCookie | null {
  const cookie = load()?.cookie;
  return cookie?.date === today ? cookie : null;
}

/** 쿠키를 깨고 남겨 둔다. 다시 뽑으면 앞의 것을 덮어쓴다. */
export function openCookie(today: string, spot: number): DailyCookie {
  const isYearly = YEARLY_OCCASIONS.includes(findOccasion(parseISO(today)));
  const fortunes = isYearly
    ? YEARLY_FORTUNES.map(toFortune)
    : [...DAILY_FORTUNES.map(toFortune), ...QUOTES];
  const read = load()?.read ?? [];
  const unread = fortunes.filter(({ message }) => !read.includes(message));
  const { message, author } = sample(unread.length > 0 ? unread : fortunes);
  const cookie: DailyCookie = {
    date: today,
    spot,
    message,
    author,
    thing: sample(LUCKY_THINGS),
    year: isYearly ? today.slice(0, 4) : undefined,
  };

  const saved: Saved = {
    cookie,
    read: unread.length > 0 ? [...read, message] : [message],
  };
  try {
    sessionStorage.setItem(SESSION_KEY.FORTUNE_COOKIE, JSON.stringify(saved));
  } catch {
    // 저장하지 못해도 이번에 깬 쿠키는 그대로 보인다.
  }
  return cookie;
}

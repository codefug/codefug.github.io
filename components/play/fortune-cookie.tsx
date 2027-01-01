"use client";

import { useTimeout } from "@mantine/hooks";
import { randomLcg } from "d3-random";
import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { playEffect } from "@/components/seasonal/play-effect";
import { useToday } from "@/components/seasonal/use-today-figure";
import { IMAGE, IMAGE_SIZE } from "@/constants/image";
import { PLAY } from "@/constants/play";
import { loadCookie, openCookie } from "@/lib/daily-cookie";
import { isReducedMotion } from "@/lib/reduced-motion";
import { cn } from "@/lib/utils";
import { PlayButton } from "./play-button";
import { SharePlayButton } from "./share-play-button";

const COOKIE_IMAGE = IMAGE.PLAY(PLAY.fortuneCookie.image);

const FLY_MS = 480;
const SHAKE_MS = 760;
const CLEAR_MS = 260;

/** 접시 위의 자리. 가운데 하나를 여덟 개가 둘러싼다. 접시의 왼쪽 위에서 잰 비율(%)이다. */
const SPOTS = [
  { left: 50, top: 49, rotate: 12 },
  { left: 50, top: 17, rotate: -24 },
  { left: 74, top: 25, rotate: 38 },
  { left: 84, top: 49, rotate: -8 },
  { left: 73, top: 74, rotate: 64 },
  { left: 49, top: 83, rotate: -36 },
  { left: 26, top: 73, rotate: 20 },
  { left: 16, top: 48, rotate: -62 },
  { left: 27, top: 25, rotate: 4 },
];

/** 쪼개질 때 튀는 부스러기. 씨앗이 같아 늘 같은 모양으로 튄다. */
const CRUMB_COUNT = 22;
const random = randomLcg(7);
const CRUMBS = Array.from({ length: CRUMB_COUNT }, (_, i) => {
  const angle = (i / CRUMB_COUNT + random() * 0.04) * Math.PI * 2;
  const distance = 70 + random() * 110;
  return {
    x: Math.round(Math.cos(angle) * distance),
    y: Math.round(Math.sin(angle) * distance),
    size: Math.round(5 + random() * 9),
    spin: Math.round(random() * 720 - 360),
  };
});

/** 고르기 → 앞으로 나와 흔들리기 → 갈라져 종이가 펴짐 → (다시 뽑으면) 치우고 다시 고르기. */
type Phase = "pick" | "opening" | "opened" | "clearing";

/** 탭을 닫기 전까지 마지막에 뽑은 운세가 남아 있고, 날이 바뀌면 새 접시가 나온다. */
export function FortuneCookie() {
  // 탭을 열어 둔 채 다음 날 돌아오면 today가 바뀌고, 아래의 key 때문에 새 접시가 나온다.
  const today = useToday();

  return (
    <div className="-mx-4 overflow-x-clip px-4 pt-2 pb-4">
      {/* 서버는 오늘이 며칠인지, 오늘 깼는지 모른다. 빈 접시를 먼저 놓고 쿠키는 그 위로 떨어뜨린다. */}
      {today ? (
        <CookiePlate key={today} today={today} />
      ) : (
        <div className={PLATE} />
      )}
    </div>
  );
}

/** 깬 뒤에 나오는 버튼이 휴대폰 브라우저의 아래쪽 바에 가리지 않게 화면 높이에 맞춘다. */
const PLATE =
  "relative mx-auto flex aspect-square w-full max-w-[clamp(14rem,42svh,26rem)] items-center justify-center rounded-full bg-muted";

function CookiePlate({ today }: { today: string }) {
  const plateRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const plateListRef = useRef<HTMLUListElement>(null);
  const againRef = useRef<HTMLButtonElement>(null);
  const [cookie, setCookie] = useState(() => loadCookie(today));
  const [phase, setPhase] = useState<Phase>(cookie ? "opened" : "pick");
  /** 이미 깨 둔 쿠키를 다시 보는 중이면 깨지는 움직임을 되풀이하지 않는다. */
  const [isRevisit, setIsRevisit] = useState(cookie !== null);
  const [round, setRound] = useState(0);
  const picked = cookie?.spot;

  const pick = (spot: number) => {
    if (phase !== "pick") return;
    setCookie(openCookie(today, spot));
    setPhase("opening");
  };

  // 고른 자리에서 가운데로 커지며 나와, 점점 세게 흔들리다 갈라진다.
  useEffect(() => {
    if (phase !== "opening" || picked === undefined) return;
    const hero = heroRef.current;
    const plateElement = plateRef.current;
    if (!hero || !plateElement) return;

    const isReduced = isReducedMotion();
    const spot = SPOTS[picked];
    const size = plateElement.clientWidth;
    const x = ((spot.left - 50) / 100) * size;
    const y = ((spot.top - 50) / 100) * size;
    const fly = hero.animate(
      [
        {
          transform: `translate(${x}px, ${y}px) rotate(${spot.rotate}deg) scale(0.42)`,
        },
        { transform: "translate(0, -12px) rotate(-6deg) scale(1.12)" },
        { transform: "none" },
      ],
      {
        duration: isReduced ? 0 : FLY_MS,
        easing: "cubic-bezier(0.3, 0, 0.2, 1)",
      },
    );
    let shake: Animation | undefined;
    fly.onfinish = () => {
      shake = hero.animate(
        [0, 3, -3, 5, -6, 8, -9, 12, -13, 15, 0].map((degree, i) => ({
          transform: `rotate(${degree}deg) scale(${1 + i * 0.012})`,
        })),
        { duration: isReduced ? 0 : SHAKE_MS, easing: "linear" },
      );
      shake.onfinish = () => {
        setPhase("opened");
        playEffect({ kind: "confetti" });
      };
    };
    return () => {
      fly.onfinish = null;
      fly.cancel();
      if (shake) shake.onfinish = null;
      shake?.cancel();
    };
  }, [phase, picked]);

  const { start: startNextRound } = useTimeout(() => {
    setCookie(null);
    setIsRevisit(false);
    setRound((count) => count + 1);
    setPhase("pick");
  }, CLEAR_MS);

  // 누른 것이 사라지므로 키보드로 이어서 쓸 자리를 옮겨 준다. 처음 들어왔을 때는 건드리지 않는다.
  useEffect(() => {
    if (phase === "opened" && !isRevisit) {
      againRef.current?.focus({ preventScroll: true });
    }
    if (phase === "pick" && round > 0) {
      plateListRef.current
        ?.querySelector("button")
        ?.focus({ preventScroll: true });
    }
  }, [phase, isRevisit, round]);

  return (
    <>
      <div
        ref={plateRef}
        data-phase={phase}
        className={cn("cookie-stage", PLATE)}
      >
        <div
          aria-hidden="true"
          className="absolute inset-[7%] rounded-full bg-background/70"
        />
        <ul key={round} ref={plateListRef} aria-label="접시에 담긴 쿠키">
          {SPOTS.map((spot, i) =>
            picked === i ? null : (
              <li
                key={`${spot.left}-${spot.top}`}
                className="absolute size-[25%]"
                style={{
                  left: `${spot.left - 12.5}%`,
                  top: `${spot.top - 12.5}%`,
                  rotate: `${spot.rotate}deg`,
                }}
              >
                <button
                  type="button"
                  onClick={() => pick(i)}
                  disabled={phase !== "pick"}
                  aria-label={`${i + 1}번째 쿠키 고르기`}
                  className={cn(
                    "cookie-pick size-full cursor-pointer rounded-full disabled:cursor-default",
                    !isRevisit && "cookie-drop",
                  )}
                  style={{ "--i": i } as CSSProperties}
                >
                  <Image
                    src={COOKIE_IMAGE}
                    alt=""
                    {...IMAGE_SIZE.FIGURE}
                    loading="eager"
                    className="cookie-idle size-full drop-shadow-md"
                  />
                </button>
              </li>
            ),
          )}
        </ul>

        {phase !== "pick" && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {!isRevisit && (
              <div className="cookie-flash absolute size-48 rounded-full bg-primary/30" />
            )}
            <div ref={heroRef} className="absolute size-[60%]">
              {/* 같은 그림을 접힌 선을 따라 둘로 나눠 겹쳐 두었다가 가른다. */}
              {["lower", "upper"].map((half) => (
                <Image
                  key={half}
                  src={COOKIE_IMAGE}
                  alt=""
                  {...IMAGE_SIZE.FIGURE}
                  loading="eager"
                  data-half={half}
                  className="cookie-half absolute inset-0 size-full"
                />
              ))}
            </div>
            {!isRevisit &&
              CRUMBS.map(({ x, y, size, spin }) => (
                <span
                  key={`${x}-${y}`}
                  className="cookie-crumb absolute rounded-[35%_65%_55%_45%] bg-[#f2a93b]"
                  style={
                    {
                      width: size,
                      height: size,
                      "--x": `${x}px`,
                      "--y": `${y}px`,
                      "--spin": `${spin}deg`,
                    } as CSSProperties
                  }
                />
              ))}
            {/* 종이는 다크 모드에서도 희다. */}
            <div className="cookie-paper relative w-full max-w-80 rounded-lg bg-white px-6 py-7 text-center text-ink shadow-xl ring-1 ring-black/5">
              {cookie?.year && (
                <p className="mb-2 font-semibold text-brand text-sm">
                  {cookie.year}년
                </p>
              )}
              <p className="text-balance font-bold text-xl leading-snug tracking-tight">
                {cookie?.message}
              </p>
              {cookie?.author && (
                <p className="mt-2 text-[#6b7280] text-sm">{cookie.author}</p>
              )}
              <p className="mt-4 text-[#6b7280] text-sm">
                행운의 물건은 {cookie?.thing}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="mx-auto mt-6 max-w-96 text-center">
        <p aria-live="polite" className="min-h-6 text-muted-foreground">
          {phase === "pick" && "끌리는 쿠키를 하나 고르세요."}
          {phase === "opened" && (
            <>
              <span className="sr-only">{cookie?.message}</span>
              마음에 안 들면 다시 뽑아도 됩니다.
            </>
          )}
        </p>
        {phase === "opened" && (
          <div
            className={cn(
              "mt-4 grid gap-2 sm:grid-cols-2",
              !isRevisit && "pop-in",
            )}
          >
            <PlayButton
              ref={againRef}
              onClick={() => {
                setPhase("clearing");
                startNextRound();
              }}
            >
              다시 뽑기
            </PlayButton>
            <SharePlayButton title="포춘쿠키" label="친구에게 알려 주기" />
          </div>
        )}
        {cookie?.author && phase === "opened" && (
          <p className="mt-4 text-muted-foreground text-xs">
            옛 문장은{" "}
            <a
              href="https://github.com/jjh2613/aphorisms"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 hover:text-foreground"
            >
              aphorisms
            </a>
            (CC BY 4.0)에서 가져왔습니다.
          </p>
        )}
      </div>
    </>
  );
}

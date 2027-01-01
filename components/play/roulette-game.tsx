"use client";

import { random, randomInt } from "es-toolkit";
import { Plus, X } from "lucide-react";
import { useRef, useState } from "react";
import { playEffect } from "@/components/seasonal/play-effect";
import { MAX_ENTRY_LENGTH } from "@/constants/play";
import { isReducedMotion } from "@/lib/reduced-motion";
import { EntryInput } from "./entry-input";
import { PlayButton } from "./play-button";
import { RouletteWheel } from "./roulette-wheel";

const MIN_ITEMS = 2;
const MAX_ITEMS = 10;

const SPIN_MS = 4200;
const SPIN_TURNS = 6;
/** 돌리기 전에 살짝 뒤로 당긴다. */
const PULL_MS = 320;
const PULL_DEGREE = 16;

type Item = { id: number; text: string };

const INITIAL_ITEMS: Item[] = [
  "김치찌개",
  "돈가스",
  "국밥",
  "파스타",
  "초밥",
  "햄버거",
].map((text, id) => ({ id, text }));

export function RouletteGame() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<Item | null>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<SVGSVGElement>(null);
  const angleRef = useRef(0);
  const nextIdRef = useRef(INITIAL_ITEMS.length);

  // 빈칸은 돌림판에 세우지 않는다.
  const filled = items.filter(({ text }) => text.trim() !== "");
  const canSpin = filled.length >= MIN_ITEMS && !isSpinning;

  // 항목이 바뀌면 칸의 크기도 바뀌어 바늘이 다른 칸을 가리킨다. 앞의 결과는 지운다.
  const changeItems = (change: (list: Item[]) => Item[]) => {
    setItems(change);
    setWinner(null);
  };

  const spin = async () => {
    const wheel = wheelRef.current;
    if (!wheel || !canSpin) return;
    setWinner(null);
    setIsSpinning(true);

    // 뽑힐 칸을 먼저 정하고, 바늘이 그 칸 안의 아무 데나 서도록 돌린다.
    const index = randomInt(filled.length);
    const slice = 360 / filled.length;
    const stopAt = (index + random(0.1, 0.9)) * slice;
    const from = angleRef.current % 360;
    const to = 360 * SPIN_TURNS - stopAt;
    const isReduced = isReducedMotion();

    try {
      if (!isReduced) {
        await wheel.animate(
          {
            transform: [
              `rotate(${from}deg)`,
              `rotate(${from - PULL_DEGREE}deg)`,
            ],
          },
          { duration: PULL_MS, easing: "ease-out", fill: "forwards" },
        ).finished;
      }
      const start = isReduced ? from : from - PULL_DEGREE;
      const animation = wheel.animate(
        { transform: [`rotate(${start}deg)`, `rotate(${to}deg)`] },
        {
          duration: isReduced ? 0 : SPIN_MS,
          easing: "cubic-bezier(0.12, 0.75, 0.12, 1)",
          fill: "forwards",
        },
      );
      if (!isReduced) {
        tickPointer(animation, pointerRef.current, (progress) =>
          Math.floor((start + (to - start) * progress) / slice),
        );
      }
      await animation.finished;
    } catch {
      return;
    }
    // 도는 중에 다른 페이지로 갔다. 떼어 낸 요소의 움직임도 끝까지 돌아 여기로 온다.
    if (!wheel.isConnected) return;
    angleRef.current = to;
    wheel.style.transform = `rotate(${to}deg)`;
    for (const done of wheel.getAnimations()) done.cancel();

    setIsSpinning(false);
    setWinner(filled[index]);
    playEffect({ kind: "confetti" });
  };

  const remove = (id: number) =>
    changeItems((list) => list.filter((item) => item.id !== id));

  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_18rem] md:items-start">
      <div>
        <RouletteWheel
          ref={wheelRef}
          pointerRef={pointerRef}
          labels={filled.map(({ text }) => text)}
          winnerIndex={filled.findIndex(({ id }) => id === winner?.id)}
        />
        {/* 여러 번 돌리는 것이라 결과를 창으로 띄우지 않는다. 자리를 미리 비워 두어 버튼이 밀리지 않는다. */}
        <p
          aria-live="polite"
          className="flex h-16 items-center justify-center text-center font-bold font-typed text-3xl tracking-tight"
        >
          {winner && <span className="pop-in">{winner.text}</span>}
        </p>
        <div className="mx-auto flex max-w-96 gap-2">
          {winner && items.length > MIN_ITEMS && (
            <PlayButton variant="secondary" onClick={() => remove(winner.id)}>
              이건 빼기
            </PlayButton>
          )}
          <PlayButton onClick={spin} disabled={!canSpin}>
            {isSpinning
              ? "돌아가는 중"
              : filled.length < MIN_ITEMS
                ? "두 개 이상 적어 주세요"
                : winner
                  ? "다시 돌리기"
                  : "돌리기"}
          </PlayButton>
        </div>
      </div>

      <fieldset disabled={isSpinning} className="space-y-2">
        <legend className="mb-2 px-1 font-medium text-muted-foreground text-sm">
          돌림판에 넣을 것
        </legend>
        {items.map((item, i) => (
          <div key={item.id} className="flex items-center gap-1">
            <EntryInput
              value={item.text}
              onChange={(event) => {
                const text = event.target.value;
                changeItems((list) =>
                  list.map((other) =>
                    other.id === item.id ? { ...other, text } : other,
                  ),
                );
              }}
              placeholder="빈칸은 빼고 돌립니다"
              maxLength={MAX_ENTRY_LENGTH}
              aria-label={`항목 ${i + 1}`}
            />
            <button
              type="button"
              onClick={() => remove(item.id)}
              disabled={items.length <= MIN_ITEMS}
              aria-label={`${item.text || `항목 ${i + 1}`} 빼기`}
              className="press flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30"
            >
              <X className="size-4.5" aria-hidden="true" />
            </button>
          </div>
        ))}
        {items.length < MAX_ITEMS && (
          <button
            type="button"
            onClick={() =>
              changeItems((list) => [
                ...list,
                { id: nextIdRef.current++, text: "" },
              ])
            }
            className="press flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl font-medium text-primary hover:bg-primary/8"
          >
            <Plus className="size-4.5" aria-hidden="true" />
            하나 더
          </button>
        )}
      </fieldset>
    </div>
  );
}

/** 칸의 경계가 지나갈 때마다 바늘이 걸려 튕긴다. */
function tickPointer(
  spin: Animation,
  pointer: SVGSVGElement | null,
  toSlice: (progress: number) => number,
) {
  let last = toSlice(0);
  const step = () => {
    const progress = spin.effect?.getComputedTiming().progress;
    if (spin.playState !== "running" || typeof progress !== "number") return;
    const current = toSlice(progress);
    if (current !== last) {
      last = current;
      pointer?.animate(
        { transform: ["rotate(-24deg)", "rotate(6deg)", "none"] },
        { duration: 160, easing: "ease-out" },
      );
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

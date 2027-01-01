"use client";

import { useElementSize, useMergedRef } from "@mantine/hooks";
import { useEffect, useRef, useState } from "react";
import { playEffect } from "@/components/seasonal/play-effect";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { showToast } from "@/components/ui/toast";
import { MAX_ENTRY_LENGTH } from "@/constants/play";
import { MAX_MARBLES, MIN_MARBLES, startPoint } from "@/lib/marble-course";
import { isReducedMotion } from "@/lib/reduced-motion";
import { drawScene, marbleColor, playRace } from "./marble-stage";
import { PlayButton } from "./play-button";

type Goal = "first" | "last";

const GOALS: { value: Goal; label: string }[] = [
  { value: "first", label: "먼저 들어오면 당첨" },
  { value: "last", label: "꼴찌가 당첨" },
];

const INITIAL_TEXT = "민지\n준호\n서연\n도윤\n하은\n지훈";

const toNames = (text: string) =>
  text
    .split(/[\n,]/)
    .map((name) => name.trim().slice(0, MAX_ENTRY_LENGTH))
    .filter(Boolean)
    .slice(0, MAX_MARBLES);

export function MarbleGame() {
  const [text, setText] = useState(INITIAL_TEXT);
  const [goal, setGoal] = useState<Goal>("first");
  const [phase, setPhase] = useState<"ready" | "loading" | "racing" | "done">(
    "ready",
  );
  const [arrived, setArrived] = useState<number[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stopRef = useRef<(() => void) | null>(null);
  const { ref: sizeRef, width } = useElementSize<HTMLCanvasElement>();
  const mergedRef = useMergedRef(canvasRef, sizeRef);

  const names = toNames(text);
  const namesKey = names.join("\n");
  const isBusy = phase === "loading" || phase === "racing";
  const canStart = names.length >= MIN_MARBLES && !isBusy;

  // 첫째는 들어오는 순간, 꼴찌는 모두 들어온 뒤에 정해진다.
  const winner =
    goal === "first"
      ? arrived[0]
      : arrived.length === names.length
        ? arrived.at(-1)
        : undefined;

  // 출발하기 전에는 이름을 적는 대로 출발선에 구슬이 놓인다.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || phase !== "ready" || width === 0) return;
    const waiting = namesKey === "" ? [] : namesKey.split("\n");
    drawScene(canvas, {
      names: waiting,
      marbles: waiting.map((_, i) => ({ ...startPoint(i), angle: 0 })),
      spinnerAngles: [],
      cameraY: 0,
    });
  }, [namesKey, phase, width]);

  useEffect(() => () => stopRef.current?.(), []);

  const start = async () => {
    if (!canStart) return;
    setArrived([]);
    setPhase("loading");
    const engine = await import("@/lib/marble-race").catch(() => null);
    const canvas = canvasRef.current;
    // 받는 동안 다른 페이지로 갔다.
    if (!canvas) return;
    if (!engine) {
      setPhase("ready");
      showToast("구슬을 굴리지 못했습니다. 연결을 확인하고 다시 눌러 주세요.");
      return;
    }

    const race = engine.createRace(names.length);
    const finish = () => {
      setPhase("done");
      if (goal === "last") playEffect({ kind: "confetti" });
    };
    if (isReducedMotion()) {
      while (race.arrived.length < names.length) race.step();
      setArrived([...race.arrived]);
      finish();
      return;
    }

    setPhase("racing");
    let isFirst = true;
    stopRef.current = playRace({
      canvas,
      race,
      names,
      follow: goal === "first" ? "leader" : "tail",
      onArrive: (order) => {
        setArrived(order);
        if (isFirst && goal === "first") playEffect({ kind: "confetti" });
        isFirst = false;
        if (order.length === names.length) finish();
      },
    });
  };

  const reset = (change: () => void) => {
    change();
    setArrived([]);
    setPhase("ready");
  };

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_18rem] md:items-start">
      <div>
        <canvas
          ref={mergedRef}
          role="img"
          aria-label={`구슬 ${names.length}개가 굴러 내려가는 길`}
          // 버튼이 휴대폰 브라우저의 아래쪽 바에 가리지 않게 화면 높이에 맞춘다.
          className="mx-auto block aspect-5/6 w-full max-w-[clamp(12rem,35svh,26rem)] rounded-3xl bg-ink font-typed md:max-w-[clamp(14rem,45svh,28rem)]"
        />
        {/* 자리를 미리 비워 두어 결과가 나와도 버튼이 밀리지 않는다. */}
        <p
          aria-live="polite"
          className="flex h-16 items-center justify-center text-center font-bold font-typed text-3xl tracking-tight"
        >
          {winner !== undefined && (
            <span className="pop-in">{names[winner]}</span>
          )}
        </p>
        <div className="mx-auto max-w-96">
          <PlayButton onClick={start} disabled={!canStart}>
            {phase === "loading"
              ? "준비하는 중"
              : phase === "racing"
                ? "굴러가는 중"
                : names.length < MIN_MARBLES
                  ? "두 명 이상 적어 주세요"
                  : phase === "done"
                    ? "다시 굴리기"
                    : "출발"}
          </PlayButton>
        </div>
      </div>

      <div className="space-y-5">
        <fieldset disabled={isBusy} className="space-y-3 disabled:opacity-60">
          <legend className="sr-only">경주 준비</legend>
          <SegmentedControl
            label="당첨을 정하는 방법"
            options={GOALS}
            value={goal}
            onChange={(value) => reset(() => setGoal(value))}
          />
          <label className="block">
            <span className="mb-2 block px-1 font-medium text-muted-foreground text-sm">
              한 줄에 한 명씩, {MAX_MARBLES}명까지
            </span>
            <textarea
              value={text}
              onChange={(event) => {
                const { value } = event.target;
                reset(() => setText(value));
              }}
              rows={7}
              autoComplete="off"
              spellCheck={false}
              // 16px보다 작으면 아이폰이 칸을 누를 때 화면을 확대한다.
              className="block w-full resize-y rounded-xl bg-muted px-4 py-3 font-typed text-base leading-7 focus-visible:outline-2 focus-visible:outline-primary"
            />
          </label>
        </fieldset>

        {arrived.length > 0 && (
          <section aria-label="들어온 순서">
            <h2 className="mb-2 px-1 font-medium text-muted-foreground text-sm">
              들어온 순서
            </h2>
            <ol className="grid grid-cols-2 gap-x-4 gap-y-1.5 px-1">
              {arrived.map((id, i) => (
                <li key={id} className="flex min-w-0 items-center gap-2">
                  <span className="w-5 shrink-0 text-right text-muted-foreground text-sm tabular-nums">
                    {i + 1}
                  </span>
                  <span
                    aria-hidden="true"
                    className="size-3 shrink-0 rounded-full"
                    style={{ background: marbleColor(id, names.length) }}
                  />
                  <span className="truncate font-typed">{names[id]}</span>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </div>
  );
}

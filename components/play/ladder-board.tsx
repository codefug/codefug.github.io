"use client";

import {
  type CSSProperties,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { playEffect } from "@/components/seasonal/play-effect";
import {
  buildLadder,
  LADDER_ROWS,
  type LadderPlan,
  type LadderPoint,
  tracePath,
} from "@/lib/ladder";
import { isReducedMotion } from "@/lib/reduced-motion";
import { cn } from "@/lib/utils";
import { PlayButton } from "./play-button";
import { SharePlayButton } from "./share-play-button";

/** SVG 안에서 세로줄 사이의 거리와 전체 높이. */
const COLUMN_WIDTH = 80;
const HEIGHT = 300;
const TRACE_MS = 1800;
/** 한꺼번에 내려갈 때 옆 사람과 구분되는 색. 두 테마에서 모두 보인다. */
const TRACE_COLORS = [
  "var(--color-brand)",
  "#ec4899",
  "#f59e0b",
  "#10b981",
  "#0ea5e9",
];

const toX = (column: number) => (column + 0.5) * COLUMN_WIDTH;
const toY = (row: number) => (row / LADDER_ROWS) * HEIGHT;
const toPath = (points: LadderPoint[]) =>
  points
    .map(({ column, row }, i) => `${i ? "L" : "M"}${toX(column)} ${toY(row)}`)
    .join("");

export function LadderBoard({
  plan,
  hash,
  onShuffle,
  onEdit,
}: {
  plan: LadderPlan;
  /** 이 사다리를 여는 주소의 # 뒤. */
  hash: string;
  onShuffle: () => void;
  onEdit: () => void;
}) {
  const ladder = useMemo(() => buildLadder(plan), [plan]);
  const { names, prizes, rungs } = ladder;
  /** 지금 내려가고 있거나 방금 내려간 사람들. */
  const [active, setActive] = useState<number[]>([]);
  const [arrived, setArrived] = useState<number[]>([]);
  /** 몇 번째 출발인지. 같은 사람을 다시 골라도 처음부터 내려가게 한다. */
  const [run, setRun] = useState(0);

  const paths = useMemo(
    () => names.map((_, i) => tracePath(ladder, i)),
    [ladder, names],
  );
  const endOf = (player: number) => paths[player].at(-1)?.column;
  const markArrived = (player: number) =>
    setArrived((list) => (list.includes(player) ? list : [...list, player]));

  const select = (player: number) => {
    // 내려가는 중에 다른 사람을 고르면 앞사람은 도착한 것으로 친다.
    active.forEach(markArrived);
    setActive([player]);
    setRun((count) => count + 1);
  };

  const isFinished = arrived.length === names.length;
  const isRacing = active.length > 1;
  const race = () => {
    setArrived([]);
    setActive(names.map((_, i) => i));
    setRun((count) => count + 1);
  };
  const handleArrive = (player: number) => {
    markArrived(player);
    if (isRacing && player === active[0]) playEffect({ kind: "confetti" });
  };

  const columns = {
    gridTemplateColumns: `repeat(${names.length}, minmax(0, 1fr))`,
  };

  return (
    <div>
      <p className="mb-5 text-center text-muted-foreground text-sm">
        이름을 누르면 사다리를 타고 내려갑니다.
      </p>
      {/* 사람이 많으면 좁은 화면에서는 옆으로 밀어 본다. */}
      <div className="-mx-4 overflow-x-auto px-4">
        <div
          className="mx-auto"
          style={{
            minWidth: `${names.length * 3.5}rem`,
            // 결과 칸까지 한 화면에 들어오게 너비로 높이를 누른다.
            maxWidth: `${names.length * 4.75}rem`,
          }}
        >
          <div className="grid" style={columns}>
            {names.map((name, i) => (
              <button
                // biome-ignore lint/suspicious/noArrayIndexKey: 같은 이름이 있을 수 있고 순서가 바뀌지 않는다
                key={i}
                type="button"
                onClick={() => select(i)}
                aria-pressed={active.includes(i)}
                className={cn(
                  "press mx-0.5 line-clamp-2 min-h-11 cursor-pointer rounded-xl px-1 py-1.5 font-semibold font-typed text-sm leading-tight",
                  active.includes(i)
                    ? "bg-primary text-primary-foreground"
                    : arrived.includes(i)
                      ? "bg-primary/10 text-primary"
                      : "bg-muted hover:bg-foreground/10",
                )}
              >
                {name}
              </button>
            ))}
          </div>
          <svg
            viewBox={`0 0 ${names.length * COLUMN_WIDTH} ${HEIGHT}`}
            className="block w-full"
            fill="none"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <g className="stroke-border">
              {names.map((_, i) => (
                <path
                  // biome-ignore lint/suspicious/noArrayIndexKey: 세로줄은 순서로만 구분된다
                  key={i}
                  d={`M${toX(i)} 0V${HEIGHT}`}
                />
              ))}
            </g>
            {/* 섞을 때마다 가로줄이 위에서부터 놓인다. */}
            <g className="stroke-border">
              {rungs.flatMap((gaps, index) =>
                gaps.map((gap) => (
                  <path
                    // biome-ignore lint/suspicious/noArrayIndexKey: 가로줄은 높이와 자리로만 구분된다
                    key={`${index}-${gap}`}
                    d={`M${toX(gap)} ${toY(index + 1)}H${toX(gap + 1)}`}
                    className="ladder-rung"
                    style={{ "--i": index } as CSSProperties}
                  />
                )),
              )}
            </g>
            {active.map((player) => (
              <TracedPath
                key={`${run}-${player}`}
                points={paths[player]}
                color={
                  isRacing
                    ? TRACE_COLORS[player % TRACE_COLORS.length]
                    : undefined
                }
                onArrive={() => handleArrive(player)}
              />
            ))}
          </svg>
          <div className="grid" style={columns} aria-live="polite">
            {prizes.map((prize, column) => {
              const player = arrived.find((i) => endOf(i) === column);
              return (
                <div
                  // biome-ignore lint/suspicious/noArrayIndexKey: 같은 결과가 여럿일 수 있고 순서가 바뀌지 않는다
                  key={column}
                  className={cn(
                    "mx-0.5 flex min-h-14 flex-col items-center justify-center rounded-xl px-1 py-1.5 text-center font-typed text-sm leading-tight",
                    player === undefined
                      ? "bg-muted text-muted-foreground"
                      : "pop-in bg-primary/10",
                  )}
                >
                  {player === undefined ? (
                    <span className="font-semibold">
                      ?<span className="sr-only"> 아직 모르는 결과</span>
                    </span>
                  ) : (
                    <>
                      <span className="line-clamp-2 font-semibold">
                        {prize}
                      </span>
                      <span className="mt-0.5 line-clamp-1 text-muted-foreground text-xs">
                        {names[player]}
                      </span>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-2 sm:grid-cols-2">
        {isFinished ? (
          <PlayButton onClick={onShuffle}>다시 섞기</PlayButton>
        ) : (
          <PlayButton onClick={race}>다 같이 내려가기</PlayButton>
        )}
        <SharePlayButton
          title="사다리타기"
          label="같은 사다리 보내기"
          hash={hash}
        />
      </div>
      <div className="mt-2 flex justify-center gap-1 text-muted-foreground text-sm">
        {!isFinished && (
          <button type="button" onClick={onShuffle} className={TEXT_BUTTON}>
            다시 섞기
          </button>
        )}
        <button type="button" onClick={onEdit} className={TEXT_BUTTON}>
          이름 고치기
        </button>
      </div>
      <p className="mt-2 text-center text-muted-foreground text-sm">
        링크에는 적은 이름과 결과가 들어 있습니다.
      </p>
    </div>
  );
}

const TEXT_BUTTON =
  "press h-11 cursor-pointer rounded-lg px-4 font-medium hover:bg-muted hover:text-foreground";

/** 공이 굴러 내려가며 지나온 길을 칠한다. 다 내려가면 알린다. */
function TracedPath({
  points,
  color = "hsl(var(--primary))",
  onArrive,
}: {
  points: LadderPoint[];
  color?: string;
  onArrive: () => void;
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const ballRef = useRef<SVGCircleElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: 사람을 고를 때마다 새로 붙으므로 한 번만 돈다
  useEffect(() => {
    const isReduced = isReducedMotion();
    const timing = {
      duration: isReduced ? 0 : TRACE_MS,
      easing: "ease-in-out",
    };
    const line = pathRef.current?.animate({ strokeDashoffset: [1, 0] }, timing);
    const ball = ballRef.current?.animate(toBallKeyframes(points), timing);
    if (!line) return;
    line.onfinish = onArrive;
    return () => {
      line.onfinish = null;
      line.cancel();
      ball?.cancel();
    };
  }, []);

  const end = points[points.length - 1];

  return (
    <g stroke={color}>
      <path
        ref={pathRef}
        d={toPath(points)}
        pathLength={1}
        strokeDasharray={1}
        strokeWidth={8}
      />
      <circle
        ref={ballRef}
        r={11}
        fill={color}
        stroke="#ffffff"
        strokeWidth={4}
        style={{ transform: toTranslate(end) }}
      />
    </g>
  );
}

const toTranslate = ({ column, row }: LadderPoint) =>
  `translate(${toX(column)}px, ${toY(row)}px)`;

/** 칠해지는 길의 끝에 공이 붙어 있게, 지나온 길이의 비율로 자리를 나눈다. */
function toBallKeyframes(points: LadderPoint[]): Keyframe[] {
  let length = 0;
  const lengths = points.map((point, i) => {
    const previous = points[i - 1] ?? point;
    length += Math.hypot(
      toX(point.column) - toX(previous.column),
      toY(point.row) - toY(previous.row),
    );
    return length;
  });
  return points.map((point, i) => ({
    transform: toTranslate(point),
    offset: lengths[i] / length,
  }));
}

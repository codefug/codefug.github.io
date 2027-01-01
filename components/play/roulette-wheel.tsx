import type { Ref } from "react";

const SIZE = 400;
const CENTER = SIZE / 2;
const RADIUS = CENTER - 6;

/** 두 테마에서 모두 보이는 색. 옆 칸과 밝기가 달라 색을 구분하지 못해도 나뉘어 보인다. */
const SLICE_COLORS = [
  { fill: "var(--color-brand)", text: "#ffffff" },
  { fill: "#c7d2fe", text: "var(--color-ink)" },
  { fill: "#818cf8", text: "var(--color-ink)" },
];
/** 마지막 칸이 첫 칸과 같은 색이 될 때 쓴다. */
const LAST_SLICE_COLOR = { fill: "#e0e7ff", text: "var(--color-ink)" };

function pickColor(index: number, count: number) {
  const wrapsToFirst = index === count - 1 && index % SLICE_COLORS.length === 0;
  return wrapsToFirst && index > 0
    ? LAST_SLICE_COLOR
    : SLICE_COLORS[index % SLICE_COLORS.length];
}

/** 바늘이 있는 위쪽(12시)에서 시작해 시계 방향으로 잰 각도의 자리. */
function pointAt(degree: number) {
  const radian = ((degree - 90) * Math.PI) / 180;
  return `${CENTER + RADIUS * Math.cos(radian)} ${CENTER + RADIUS * Math.sin(radian)}`;
}

export function RouletteWheel({
  ref,
  pointerRef,
  labels,
  winnerIndex,
}: {
  ref: Ref<HTMLDivElement>;
  pointerRef: Ref<SVGSVGElement>;
  labels: string[];
  /** 뽑힌 칸. 나머지 칸은 흐려진다. 없으면 -1이다. */
  winnerIndex: number;
}) {
  const slice = 360 / labels.length;

  return (
    <div
      role="img"
      aria-label={`돌림판: ${labels.join(", ")}`}
      // 돌리기 버튼이 휴대폰 브라우저의 아래쪽 바에 가리지 않게 화면 높이에 맞춘다.
      className="relative mx-auto aspect-square w-full max-w-[clamp(14rem,42svh,24rem)]"
    >
      <div ref={ref} className="size-full will-change-transform">
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="size-full"
          aria-hidden="true"
        >
          {labels.length < 2 ? (
            <circle
              cx={CENTER}
              cy={CENTER}
              r={RADIUS}
              fill={LAST_SLICE_COLOR.fill}
            />
          ) : (
            labels.map((label, i) => {
              const color = pickColor(i, labels.length);
              return (
                <g
                  // biome-ignore lint/suspicious/noArrayIndexKey: 같은 항목이 여럿일 수 있다
                  key={i}
                  className="roulette-slice"
                  opacity={winnerIndex < 0 || winnerIndex === i ? 1 : 0.3}
                >
                  <path
                    d={`M${CENTER} ${CENTER}L${pointAt(i * slice)}A${RADIUS} ${RADIUS} 0 0 1 ${pointAt((i + 1) * slice)}Z`}
                    fill={color.fill}
                  />
                  <text
                    x={CENTER + RADIUS * 0.9}
                    y={CENTER}
                    transform={`rotate(${(i + 0.5) * slice - 90} ${CENTER} ${CENTER})`}
                    textAnchor="end"
                    dominantBaseline="central"
                    fill={color.text}
                    className="font-bold font-typed text-[1.25rem]"
                    // 긴 말은 가운데 단추에 닿지 않게 좁힌다.
                    {...(label.length > 7 && {
                      textLength: RADIUS * 0.66,
                      lengthAdjust: "spacingAndGlyphs",
                    })}
                  >
                    {label}
                  </text>
                </g>
              );
            })
          )}
          <circle cx={CENTER} cy={CENTER} r={26} fill="#ffffff" />
          <circle cx={CENTER} cy={CENTER} r={10} fill="var(--color-brand)" />
        </svg>
      </div>
      <svg
        ref={pointerRef}
        viewBox="0 -8 32 48"
        aria-hidden="true"
        className="pointer-tick absolute -top-5 left-1/2 w-8 -translate-x-1/2 drop-shadow-md"
      >
        <path
          d="M16 38 3.5 14.5a14 14 0 1 1 25 0Z"
          fill="var(--color-ink)"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

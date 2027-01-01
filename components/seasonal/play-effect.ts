import type { Options, Shape } from "canvas-confetti";
import { delay, random, sample } from "es-toolkit";
import { IMAGE } from "@/constants/image";
import type { SeasonalEffect } from "@/constants/seasons";
import { isReducedMotion } from "@/lib/reduced-motion";

/** 떨어지는 그림 한 장의 화면 크기(px). */
const SPRITE_SIZE = 28;
const FALLING_COUNT = 36;
const FALLING_MS = 2400;

/** 라이브러리의 글자 한 칸이 10px이라 24px 글자가 된다. */
const LETTER_SCALE = 2.4;
/** 밝은 화면과 어두운 화면에서 모두 보이는 색. */
const LETTER_COLORS = ["#818cf8", "#f59e0b", "#ec4899", "#10b981"];

let playingCount = 0;

/** 라이브러리와 그림은 처음 쓸 때 받고, 그리는 일은 worker가 해서 스크롤을 막지 않는다. */
export async function playEffect(
  effect: SeasonalEffect,
  { isForced = false }: { isForced?: boolean } = {},
): Promise<void> {
  if (isReducedMotion()) return;
  // 연달아 눌러도 겹쳐 쌓이지 않게 한 번에 하나만 돌린다.
  if (playingCount > 0 && !isForced) return;
  playingCount += 1;
  try {
    const { default: confetti } = await import("canvas-confetti");
    if (effect.kind === "confetti") {
      await fireConfetti(confetti);
      return;
    }
    if (effect.kind === "fireworks") {
      await fireFireworks(confetti);
      return;
    }
    const shapes =
      effect.kind === "falling"
        ? await Promise.all(effect.images.map(loadSprite))
        : LETTER_COLORS.flatMap((color) =>
            effect.letters.map((text) =>
              confetti.shapeFromText({
                text,
                color,
                scalar: LETTER_SCALE,
                fontFamily: getComputedStyle(document.body).fontFamily,
              }),
            ),
          );
    await dropShapes(
      confetti,
      shapes,
      effect.kind === "falling" ? 1 : LETTER_SCALE,
    );
  } catch {
    // 장식이라 받지 못하면 조용히 넘어간다.
  } finally {
    playingCount -= 1;
  }
}

type Confetti = (options: Options) => unknown;

async function loadSprite(name: string): Promise<Shape> {
  const response = await fetch(IMAGE.FALLING(name));
  if (!response.ok) throw new Error(`${name} ${response.status}`);
  const bitmap = await createImageBitmap(await response.blob());
  const scale = SPRITE_SIZE / bitmap.width;
  const offset = -SPRITE_SIZE / 2;
  return {
    type: "bitmap",
    bitmap,
    // 타입은 DOMMatrix지만 worker에 넘길 때는 숫자 배열이어야 한다. 라이브러리도 배열을 쓴다.
    matrix: [scale, 0, 0, scale, offset, offset] as unknown as DOMMatrix,
  };
}

/** 화면 양쪽 아래에서 가운데로 쏘아 올린다. */
async function fireConfetti(confetti: Confetti) {
  for (let i = 0; i < 3; i++) {
    for (const side of [0, 1]) {
      confetti({
        particleCount: 45,
        angle: side === 0 ? 60 : 120,
        spread: 60,
        startVelocity: 48,
        ticks: 180,
        origin: { x: side, y: 0.75 },
      });
    }
    await delay(350);
  }
}

/** 화면 왼쪽과 오른쪽 하늘에서 번갈아 터진다. 뒤로 갈수록 작아진다. */
async function fireFireworks(confetti: Confetti) {
  const count = 12;
  for (let i = 0; i < count; i++) {
    const left = i % 2 === 0 ? 0.1 : 0.65;
    confetti({
      particleCount: Math.round(70 * (1 - i / count)) + 15,
      spread: 360,
      startVelocity: 28,
      ticks: 90,
      origin: { x: random(left, left + 0.25), y: random(0.05, 0.45) },
    });
    await delay(260);
  }
}

/** 위에서 하나씩 천천히 떨어뜨린다. */
async function dropShapes(confetti: Confetti, shapes: Shape[], scalar: number) {
  for (let i = 0; i < FALLING_COUNT; i++) {
    confetti({
      particleCount: 1,
      startVelocity: 0,
      ticks: 320,
      gravity: random(0.9, 1.5),
      drift: random(-0.6, 0.6),
      scalar: scalar * random(0.7, 1.2),
      origin: { x: random(0, 1), y: -0.05 },
      shapes: [sample(shapes)],
      flat: true,
    });
    await delay(FALLING_MS / FALLING_COUNT);
  }
}

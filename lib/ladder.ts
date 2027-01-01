import { shuffler } from "d3-array";
import { randomLcg } from "d3-random";
import { Base64 } from "js-base64";
import * as z from "zod/mini";
import { MAX_ENTRY_LENGTH } from "@/constants/play";

export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 8;

/** 가로줄이 놓일 수 있는 높이의 수. */
const ROW_COUNT = 12;
/** 자리마다 가로줄을 놓을 확률. */
const RUNG_CHANCE = 0.38;

/** 사다리를 다시 그리는 데 필요한 전부. 이것만 링크에 담는다. */
export type LadderPlan = {
  seed: number;
  names: string[];
  prizes: string[];
};

type Ladder = {
  names: string[];
  /** 섞어서 사다리 아래에 놓은 순서. */
  prizes: string[];
  /** rungs[높이]는 그 높이에서 가로줄이 시작하는 세로줄 번호들이다. */
  rungs: number[][];
};

export type LadderPoint = { column: number; row: number };

export function createSeed(): number {
  return crypto.getRandomValues(new Uint32Array(1))[0];
}

function buildRungs(columnCount: number, random: () => number): number[][] {
  const rungs: number[][] = Array.from({ length: ROW_COUNT }, () => []);
  // 같은 높이에서 가로줄이 이어지면 어느 쪽으로 갈지 정할 수 없어 옆자리는 비운다.
  const canPlace = (row: number, gap: number) =>
    !rungs[row].some((placed) => Math.abs(placed - gap) <= 1);

  for (let row = 0; row < ROW_COUNT; row++) {
    for (let gap = 0; gap < columnCount - 1; gap++) {
      if (random() < RUNG_CHANCE && canPlace(row, gap)) rungs[row].push(gap);
    }
  }
  // 가로줄이 하나도 없는 사이가 생기면 사다리가 둘로 나뉘어 보인다.
  for (let gap = 0; gap < columnCount - 1; gap++) {
    if (rungs.some((row) => row.includes(gap))) continue;
    const row = rungs.findIndex((_, index) => canPlace(index, gap));
    if (row !== -1) rungs[row].push(gap);
  }
  return rungs;
}

/** 가까운 자리로 내려갈 확률이 높은 것이 사다리의 성질이라, 결과를 먼저 섞어 모두에게 공평하게 한다. */
export function buildLadder({ seed, names, prizes }: LadderPlan): Ladder {
  // 같은 씨앗이면 어느 기기에서나 같은 순서로 수를 낸다. 그래서 링크를 받은 사람도 같은 사다리를 본다.
  const random = randomLcg(seed);
  return {
    names,
    prizes: shuffler(random)([...prizes]),
    rungs: buildRungs(names.length, random),
  };
}

/** 한 사람이 지나는 꺾이는 점들. 마지막 점의 column이 도착한 자리다. */
export function tracePath(ladder: Ladder, start: number): LadderPoint[] {
  let column = start;
  const points: LadderPoint[] = [{ column, row: 0 }];
  ladder.rungs.forEach((gaps, index) => {
    const row = index + 1;
    const next = gaps.includes(column)
      ? column + 1
      : gaps.includes(column - 1)
        ? column - 1
        : column;
    if (next === column) return;
    points.push({ column, row }, { column: next, row });
    column = next;
  });
  points.push({ column, row: ROW_COUNT + 1 });
  return points;
}

/** 세로줄의 길이(가로줄 높이 단위). */
export const LADDER_ROWS = ROW_COUNT + 1;

const textList = z
  .array(
    z.pipe(
      z.string(),
      z.transform((text) => text.slice(0, MAX_ENTRY_LENGTH)),
    ),
  )
  .check(z.minLength(MIN_PLAYERS), z.maxLength(MAX_PLAYERS));

/** 링크에 담는 모양. 주소가 짧아지게 이름표 없이 순서로만 적는다. */
const linkSchema = z
  .tuple([z.int(), textList, textList])
  .check(z.refine(([, names, prizes]) => names.length === prizes.length));

/** 한글을 담을 수 있고 주소에 써도 되는 글자(base64url)로 바꾼다. */
export function encodePlan({ seed, names, prizes }: LadderPlan): string {
  return Base64.encodeURI(JSON.stringify([seed, names, prizes]));
}

/** 주소는 누구나 고칠 수 있으므로 모양이 맞지 않으면 버린다. */
export function decodePlan(text: string): LadderPlan | null {
  try {
    const [seed, names, prizes] = linkSchema.parse(
      JSON.parse(Base64.decode(text)),
    );
    return { seed, names, prizes };
  } catch {
    return null;
  }
}

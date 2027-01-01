/** 구슬 경주 코스의 모양. 물리 계산(lib/marble-race.ts)과 그리기(components/play/marble-stage.ts)가 같은 값을 읽는다. 단위는 m이고 y는 아래로 커진다. */

type Point = { x: number; y: number };
export type Wall = { from: Point; to: Point };
export type Peg = Point & { radius: number };
/** 십자 모양 날개. speed는 1초에 도는 각도(라디안)이고 음수면 반대로 돈다. */
export type Spinner = Point & { radius: number; speed: number };

export const COURSE_WIDTH = 10;
export const FINISH_Y = 45;
/** 결승선 아래로 구슬이 빠져나가는 자리까지의 길이. */
export const COURSE_HEIGHT = FINISH_Y + 3;
export const MARBLE_RADIUS = 0.3;
export const SPINNER_THICKNESS = 0.2;

/** 한 번에 계산하는 시간(초). 화면이 느려도 이 간격을 지켜야 구슬이 벽을 뚫지 않는다. */
export const STEP_SECONDS = 1 / 60;

export const MIN_MARBLES = 2;
export const MAX_MARBLES = 20;

const wall = (x1: number, y1: number, x2: number, y2: number): Wall => ({
  from: { x: x1, y: y1 },
  to: { x: x2, y: y2 },
});

/** 줄마다 반 칸씩 어긋나게 박은 못. */
function pegRows(top: number, rowCount: number): Peg[] {
  const gap = 1.6;
  return Array.from({ length: rowCount }, (_, row) => {
    const isShifted = row % 2 === 1;
    return Array.from({ length: isShifted ? 5 : 6 }, (_, column) => ({
      x: 1 + column * gap + (isShifted ? gap / 2 : 0),
      y: top + row * 1.4,
      radius: 0.14,
    }));
  }).flat();
}

export const PEGS: Peg[] = [...pegRows(5, 6), ...pegRows(40.5, 2)];

export const WALLS: Wall[] = [
  wall(0, -3, 0, COURSE_HEIGHT),
  wall(COURSE_WIDTH, -3, COURSE_WIDTH, COURSE_HEIGHT),
  // 좌우로 번갈아 굴러 내려가는 비탈.
  wall(0, 14.5, 7.8, 16.5),
  wall(COURSE_WIDTH, 18, 2.2, 20),
  wall(0, 21.5, 7.8, 23.5),
  // 한 줄로 모이는 깔때기.
  wall(0, 34, 4.1, 37.5),
  wall(COURSE_WIDTH, 34, 5.9, 37.5),
  wall(4.1, 37.5, 4.1, 38.5),
  wall(5.9, 37.5, 5.9, 38.5),
];

export const SPINNERS: Spinner[] = [
  { x: 2.6, y: 27, radius: 1.5, speed: 2.2 },
  { x: 7.4, y: 27, radius: 1.5, speed: -2.2 },
  { x: 5, y: 30.6, radius: 1.7, speed: 2.6 },
  // 깔때기 입구에서 구슬끼리 끼는 것을 풀어 준다.
  { x: 5, y: 35.6, radius: 0.9, speed: -3.2 },
];

const START_COLUMNS = 7;

/** 출발선에 쌓아 둔 자리. 아래쪽 줄이 앞이다. */
export function startPoint(slot: number): Point {
  const row = Math.floor(slot / START_COLUMNS);
  return {
    x: 1.4 + (slot % START_COLUMNS) * 1.2 + (row % 2) * 0.3,
    y: 3 - row * 0.8,
  };
}

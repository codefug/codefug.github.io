import {
  COURSE_HEIGHT,
  COURSE_WIDTH,
  FINISH_Y,
  MARBLE_RADIUS,
  PEGS,
  SPINNER_THICKNESS,
  SPINNERS,
  STEP_SECONDS,
  WALLS,
} from "@/lib/marble-course";
// 값을 가져오면 물리 엔진이 페이지와 함께 내려온다. 타입만 가져온다.
import type { Marble, Race } from "@/lib/marble-race";

const LINE_COLOR = "#818cf8";
const PEG_COLOR = "#c7d2fe";
const LABEL_SIZE = 12;
const FINISH_CELL = 0.5;

/** 탭을 다녀오거나 화면이 멈칫했을 때 밀린 시간을 한꺼번에 따라잡지 않게 한다. */
const MAX_FRAME_SECONDS = 0.1;
/** 카메라가 1초 동안 목표까지 다가가는 빠르기. */
const CAMERA_SPEED = 4;

export type Scene = {
  names: string[];
  marbles: (Marble | null)[];
  spinnerAngles: number[];
  /** 화면 맨 위에 보이는 코스의 높이(m). */
  cameraY: number;
};

/** 이웃한 번호끼리 색이 멀리 떨어지게 색상환을 나눈다. */
export const marbleColor = (id: number, count: number) =>
  `hsl(${(id * 360) / count} 80% 66%)`;

/** 캔버스를 화면의 화소에 맞추고, 1이 1m가 되게 한다. */
function prepare(canvas: HTMLCanvasElement) {
  const ratio = window.devicePixelRatio;
  const width = Math.round(canvas.clientWidth * ratio);
  const height = Math.round(canvas.clientHeight * ratio);
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context || width === 0) return null;
  const scale = width / COURSE_WIDTH;
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.clearRect(0, 0, COURSE_WIDTH, height / scale);
  return { context, pixel: ratio / scale, viewHeight: height / scale };
}

export function drawScene(canvas: HTMLCanvasElement, scene: Scene) {
  const prepared = prepare(canvas);
  if (!prepared) return;
  const { context, pixel } = prepared;
  context.translate(0, -scene.cameraY);
  context.lineCap = "round";

  drawFinish(context);

  context.strokeStyle = LINE_COLOR;
  context.lineWidth = 0.12;
  context.beginPath();
  for (const { from, to } of WALLS) {
    context.moveTo(from.x, from.y);
    context.lineTo(to.x, to.y);
  }
  context.stroke();

  context.fillStyle = PEG_COLOR;
  for (const { x, y, radius } of PEGS) fillCircle(context, x, y, radius);

  SPINNERS.forEach(({ x, y, radius }, i) => {
    context.save();
    context.translate(x, y);
    context.rotate(scene.spinnerAngles[i] ?? 0);
    context.lineWidth = SPINNER_THICKNESS;
    context.strokeStyle = PEG_COLOR;
    context.beginPath();
    context.moveTo(-radius, 0);
    context.lineTo(radius, 0);
    context.moveTo(0, -radius);
    context.lineTo(0, radius);
    context.stroke();
    context.restore();
  });

  scene.marbles.forEach((marble, id) => {
    if (!marble) return;
    context.fillStyle = marbleColor(id, scene.marbles.length);
    fillCircle(context, marble.x, marble.y, MARBLE_RADIUS);
    // 빛이 맺힌 자리. 구르는 것이 보이게 함께 돈다.
    context.fillStyle = "rgb(255 255 255 / 0.75)";
    const angle = marble.angle - Math.PI / 4;
    fillCircle(
      context,
      marble.x + Math.cos(angle) * MARBLE_RADIUS * 0.45,
      marble.y + Math.sin(angle) * MARBLE_RADIUS * 0.45,
      MARBLE_RADIUS * 0.22,
    );
  });

  // 이름은 구슬에 가리지 않게 마지막에 쓴다.
  context.font = `600 ${LABEL_SIZE * pixel}px ${getComputedStyle(canvas).fontFamily}`;
  context.textAlign = "center";
  context.lineJoin = "round";
  context.lineWidth = 3 * pixel;
  context.strokeStyle = "#1e1b4b";
  context.fillStyle = "#ffffff";
  scene.marbles.forEach((marble, id) => {
    if (!marble) return;
    const y = marble.y - MARBLE_RADIUS - 4 * pixel;
    context.strokeText(scene.names[id], marble.x, y);
    context.fillText(scene.names[id], marble.x, y);
  });
}

function fillCircle(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
) {
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();
}

function drawFinish(context: CanvasRenderingContext2D) {
  for (let row = 0; row < 2; row++) {
    for (let column = 0; column < COURSE_WIDTH / FINISH_CELL; column++) {
      context.fillStyle = (row + column) % 2 === 0 ? "#ffffff" : "#4f46e5";
      context.fillRect(
        column * FINISH_CELL,
        FINISH_Y + row * FINISH_CELL,
        FINISH_CELL,
        FINISH_CELL,
      );
    }
  }
}

/** 모두 도착할 때까지 그린다. 돌려주는 함수를 부르면 멈춘다. */
export function playRace({
  canvas,
  race,
  names,
  follow,
  onArrive,
}: {
  canvas: HTMLCanvasElement;
  race: Race;
  names: string[];
  /** 카메라가 따라갈 구슬. */
  follow: "leader" | "tail";
  /** 순위가 늘어날 때마다 부른다. */
  onArrive: (arrived: number[]) => void;
}): () => void {
  let frame = 0;
  let previous = performance.now();
  let pending = 0;
  let cameraY = 0;
  let arrivedCount = 0;

  const render = (now: number) => {
    const seconds = Math.min((now - previous) / 1000, MAX_FRAME_SECONDS);
    previous = now;
    pending += seconds;
    while (pending >= STEP_SECONDS) {
      race.step();
      pending -= STEP_SECONDS;
    }

    const marbles = race.marbles();
    const depths = marbles.flatMap((marble) => (marble ? [marble.y] : []));
    if (depths.length > 0) {
      const target =
        follow === "leader" ? Math.max(...depths) : Math.min(...depths);
      const viewHeight =
        (COURSE_WIDTH * canvas.clientHeight) / canvas.clientWidth;
      const wanted = Math.min(
        Math.max(target - viewHeight / 2, 0),
        COURSE_HEIGHT - viewHeight,
      );
      cameraY += (wanted - cameraY) * Math.min(seconds * CAMERA_SPEED, 1);
    }
    drawScene(canvas, {
      names,
      marbles,
      spinnerAngles: race.spinnerAngles(),
      cameraY,
    });

    if (race.arrived.length !== arrivedCount) {
      arrivedCount = race.arrived.length;
      onArrive([...race.arrived]);
    }
    if (arrivedCount < names.length) frame = requestAnimationFrame(render);
  };
  frame = requestAnimationFrame(render);
  return () => cancelAnimationFrame(frame);
}

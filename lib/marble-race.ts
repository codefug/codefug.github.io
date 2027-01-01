import { shuffle } from "es-toolkit";
import { Box, Circle, Edge, Vec2, World } from "planck";
import {
  FINISH_Y,
  MARBLE_RADIUS,
  PEGS,
  SPINNER_THICKNESS,
  SPINNERS,
  STEP_SECONDS,
  startPoint,
  WALLS,
} from "./marble-course";

// 물리 엔진(gzip 55KB)이 딸려 오는 파일이다. 출발을 누를 때 import()로 받는다.
// matter-js가 더 작지만, 빠른 물체가 얇은 벽을 뚫고 지나가는 것을 막아 주지 않는다.

/** 이만큼 내려가지 못한 채로 STUCK_SECONDS가 지나면 끼인 것으로 보고 튕겨 준다. */
const STUCK_DISTANCE = 0.4;
const STUCK_SECONDS = 2;
/** 그래도 끝나지 않으면 많이 내려온 순서로 끝낸다. */
const MAX_SECONDS = 90;

export type Marble = { x: number; y: number; angle: number };

export type Race = {
  /** 구슬마다의 지금 자리. 결승선을 지나면 null이다. 기다리지 않고 순위를 정한 꼴찌는 있던 자리에 남는다. */
  marbles: () => (Marble | null)[];
  spinnerAngles: () => number[];
  /** 도착한 순서로 적은 구슬 번호. */
  arrived: number[];
  step: () => void;
};

export function createRace(count: number): Race {
  const world = new World({ gravity: new Vec2(0, 10) });

  const ground = world.createBody();
  for (const { from, to } of WALLS) {
    ground.createFixture({
      shape: new Edge(new Vec2(from.x, from.y), new Vec2(to.x, to.y)),
      friction: 0.05,
    });
  }
  for (const { x, y, radius } of PEGS) {
    ground.createFixture({
      shape: new Circle(new Vec2(x, y), radius),
      restitution: 0.5,
    });
  }

  const spinners = SPINNERS.map(({ x, y, radius, speed }) => {
    const body = world.createBody({
      type: "kinematic",
      position: new Vec2(x, y),
      angularVelocity: speed,
    });
    for (const angle of [0, Math.PI / 2]) {
      body.createFixture({
        shape: new Box(radius, SPINNER_THICKNESS / 2, new Vec2(0, 0), angle),
        friction: 0.1,
      });
    }
    return body;
  });

  // 어느 자리에서 출발하는지가 결과를 가르므로 자리를 섞어 모두에게 공평하게 한다.
  const slots = shuffle(Array.from({ length: count }, (_, i) => i));
  const runners = slots.map((slot) => {
    const { x, y } = startPoint(slot);
    const body = world.createBody({
      type: "dynamic",
      bullet: true,
      position: new Vec2(x + (Math.random() - 0.5) * 0.2, y),
      linearVelocity: new Vec2((Math.random() - 0.5) * 3, 0),
    });
    body.createFixture({
      shape: new Circle(MARBLE_RADIUS),
      density: 1,
      friction: 0.05,
      restitution: 0.4,
    });
    return { body, deepestY: y, movedAt: 0, isOut: false };
  });

  const arrived: number[] = [];
  let seconds = 0;
  const isRunning = (id: number) => !arrived.includes(id);
  const yOf = (id: number) => runners[id].body.getPosition().y;

  const step = () => {
    if (arrived.length === count) return;
    world.step(STEP_SECONDS);
    seconds += STEP_SECONDS;

    const running = runners.map((_, id) => id).filter(isRunning);
    // 같은 순간에 둘이 들어오면 더 내려간 쪽이 앞이다.
    const byDepth = running.toSorted((a, b) => yOf(b) - yOf(a));
    for (const id of byDepth) {
      if (yOf(id) < FINISH_Y && seconds < MAX_SECONDS) break;
      arrived.push(id);
      runners[id].isOut = true;
      world.destroyBody(runners[id].body);
    }
    // 하나만 남으면 순위가 정해졌으므로 기다리지 않는다.
    const rest = running.filter(isRunning);
    if (rest.length === 1) arrived.push(rest[0]);

    for (const id of rest) {
      const runner = runners[id];
      const y = yOf(id);
      if (y > runner.deepestY + STUCK_DISTANCE) {
        runner.deepestY = y;
        runner.movedAt = seconds;
      } else if (seconds - runner.movedAt > STUCK_SECONDS) {
        runner.movedAt = seconds;
        runner.body.setLinearVelocity(
          new Vec2((Math.random() - 0.5) * 8, -3 - Math.random() * 3),
        );
      }
    }
  };

  return {
    arrived,
    step,
    spinnerAngles: () => spinners.map((body) => body.getAngle()),
    marbles: () =>
      runners.map(({ body, isOut }) => {
        if (isOut) return null;
        const { x, y } = body.getPosition();
        return { x, y, angle: body.getAngle() };
      }),
  };
}

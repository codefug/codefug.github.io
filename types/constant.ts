/**
 * 이름으로 골라 쓰는 상수 묶음. 정해진 값은 그대로 두고, 받아야 완성되는 값은 인자 하나를 받는 함수로 둔다.
 * `as const satisfies ConstantMap<...>`로 붙이면 모양은 검사하면서 값마다의 좁은 타입은 남는다.
 */
export type ConstantMap<Value> = Readonly<
  Record<string, Value | ((param: never) => Value)>
>;

// biome-ignore-all lint/correctness/noComponentHookFactories: 렌더링 중에 만들면 상태가 사라지는 것을 막는 규칙이다. 이 팩토리는 모듈 맨 위에서 한 번만 부른다.
"use client";

import { createContext, type ReactNode, useContext } from "react";

/**
 * Provider와 값을 꺼내는 훅을 한 쌍으로 만든다. Provider 밖에서 부르면 바로 오류를 내서
 * 꺼내 쓰는 쪽은 값이 없는 경우를 다루지 않아도 된다. 컴포넌트 안에서 부르지 않는다.
 *
 * @radix-ui/react-context는 값을 객체의 props로 펼쳐 받아 배열이나 글자를 그대로 넣을 수 없다.
 *
 * @param name 오류 문구와 React 개발자 도구에 보이는 이름. "Sidebar"면 SidebarProvider와 useSidebar다.
 */
export function createStrictContext<Value>(name: string) {
  const Context = createContext<Value | undefined>(undefined);
  Context.displayName = name;

  function Provider({
    value,
    children,
  }: {
    value: Value;
    children: ReactNode;
  }) {
    return <Context value={value}>{children}</Context>;
  }

  function useStrictContext(): Value {
    const value = useContext(Context);
    if (value === undefined) {
      throw new Error(`use${name}는 ${name}Provider 안에서 쓴다`);
    }
    return value;
  }

  return [Provider, useStrictContext] as const;
}

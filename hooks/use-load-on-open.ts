import { type ComponentType, useEffect, useEffectEvent, useState } from "react";
import { showToast } from "@/components/ui/toast";

type Loader<Props> = {
  /** 받아 둔 컴포넌트. 아직 받지 않았으면 null이다. */
  current: ComponentType<Props> | null;
  load: () => Promise<ComponentType<Props>>;
  /** 누르기 직전에 미리 받아 두면 기다림 없이 열린다. 여는 버튼에 펼쳐 넣는다. */
  preloadProps: { onPointerEnter: () => void; onFocus: () => void };
};

/** 누르면 열리는 화면의 파일을 받는 방법. 한 번 받으면 다시 받지 않고, 실패하면 다음에 다시 받는다. */
export function createLoader<Props>(
  importComponent: () => Promise<ComponentType<Props>>,
): Loader<Props> {
  const preload = () => void loader.load().catch(() => {});
  const loader: Loader<Props> = {
    current: null,
    load: async () => {
      loader.current ??= await importComponent();
      return loader.current;
    },
    preloadProps: { onPointerEnter: preload, onFocus: preload },
  };
  return loader;
}

/**
 * 처음 열 때 파일을 받아 컴포넌트를 돌려준다. 한 번도 열지 않으면 아무것도 받지 않는다.
 * next/dynamic은 받지 못하면 페이지 전체를 오류 화면으로 바꾸고 다시 받지도 않는다.
 * 여기서는 읽던 글을 그대로 두고, 다시 누르면 다시 받도록 직접 받는다.
 */
export function useLoadOnOpen<Props>(
  loader: Loader<Props>,
  isOpen: boolean,
  onClose: () => void,
): ComponentType<Props> | null {
  const [Loaded, setLoaded] = useState(() => loader.current);
  const isWaiting = isOpen && !Loaded;

  const handleFail = useEffectEvent(() => {
    onClose();
    showToast("열지 못했습니다. 연결을 확인하고 다시 눌러 주세요.");
  });

  useEffect(() => {
    if (!isWaiting) return;
    let isStale = false;
    loader.load().then(
      (component) => !isStale && setLoaded(() => component),
      () => !isStale && handleFail(),
    );
    return () => {
      isStale = true;
    };
  }, [isWaiting, loader]);

  return Loaded;
}

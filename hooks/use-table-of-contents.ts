import { useEffect, useState } from "react";

export type TocHeading = { id: string; text: string };

/** 제목이 화면 위에서 이만큼(px) 안으로 들어오면 읽는 중으로 본다. 목차를 눌러 멈추는 자리(globals.css의 scroll-margin-top 6rem)보다 커야 한다. */
const ACTIVATION_OFFSET = 100;

function collectHeadings(): HTMLElement[] {
  const prose = document.querySelector(".prose");
  if (!prose) return [];

  return Array.from(
    prose.querySelectorAll<HTMLElement>("h1, h2, h3, h4, h5, h6"),
  )
    .slice(1) // skip post title
    .filter((heading) => heading.id); // 본문 아래 카드 제목은 id가 없다
}

/** 화면 위쪽 기준선을 지난 heading 중 마지막 것. 아직 아무것도 안 지났으면 첫 heading이다. */
function findActiveHeadingId(headings: HTMLElement[]): string | null {
  const passed = headings.findLast(
    (heading) => heading.getBoundingClientRect().top <= ACTIVATION_OFFSET,
  );
  return (passed ?? headings[0])?.id ?? null;
}

/**
 * 본문 heading 목록과 지금 읽고 있는 heading의 id를 함께 준다.
 * @mantine/hooks의 useScrollSpy는 스크롤할 때마다 모든 heading의 자리를 다시 잰다.
 */
const useTableOfContents = () => {
  const [headings, setHeadings] = useState<TocHeading[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const found = collectHeadings();
    // biome-ignore lint/nursery/useReactCompiler: 목차는 다 그려진 본문에서만 읽을 수 있다.
    setHeadings(found.map((el) => ({ id: el.id, text: el.textContent ?? "" })));

    // 스크롤할 때마다 위치를 재지 않고, heading이 기준선을 넘을 때만 다시 고른다.
    // 아래쪽을 끝없이 넓혀 두어야 한 번에 멀리 건너뛰어도 기준선을 넘은 것을 놓치지 않는다.
    const observer = new IntersectionObserver(
      () => setActiveId(findActiveHeadingId(found)),
      { rootMargin: `-${ACTIVATION_OFFSET + 1}px 0px 1000000px 0px` },
    );
    for (const heading of found) observer.observe(heading);
    return () => observer.disconnect();
  }, []);

  return { headings, activeId };
};

export default useTableOfContents;

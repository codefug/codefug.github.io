"use client";

import { useWindowEvent } from "@mantine/hooks";
import { List } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import useTableOfContents, {
  type TocHeading,
} from "@/hooks/use-table-of-contents";
import { cn } from "@/lib/utils";
import { LazyBottomSheet, preloadBottomSheet } from "../ui/lazy-bottom-sheet";
import { useSidebar } from "../ui/sidebar";

// 본문 옆에 빈자리가 있으면 거기에 늘 보이고, 없으면 버튼으로 열 때만 자리를 쓴다.
export default function TableOfContents() {
  const { headings, activeId } = useTableOfContents();
  const { state } = useSidebar();
  const hasRail = state === "collapsed";
  const [isOpen, setIsOpen] = useState(false);

  if (!headings.length) return null;

  return (
    <>
      {hasRail && (
        <aside className="not-prose absolute top-0 left-full ml-10 hidden h-full w-48 xl:block print:hidden">
          <div className="sticky top-24">
            <TocList headings={headings} activeId={activeId} />
          </div>
        </aside>
      )}
      <TocTrigger
        isOpen={isOpen}
        onOpen={() => setIsOpen(true)}
        className={hasRail ? "xl:hidden" : undefined}
      />
      <LazyBottomSheet
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="목차"
        className="max-w-md"
      >
        <TocList
          headings={headings}
          activeId={activeId}
          onSelect={() => setIsOpen(false)}
        />
      </LazyBottomSheet>
    </>
  );
}

function TocTrigger({
  isOpen,
  onOpen,
  className,
}: {
  isOpen: boolean;
  onOpen: () => void;
  className?: string;
}) {
  const isScrollingDown = useScrollDirection() === "down";

  return (
    <button
      type="button"
      {...preloadBottomSheet}
      onClick={onOpen}
      aria-label="목차 열기"
      aria-expanded={isOpen}
      aria-haspopup="dialog"
      className={cn(
        // 화면 가운데 오른쪽에 두면 좁은 화면에서 본문 글자를 가린다. 맨 위로 버튼 바로 위, 모서리에 둔다.
        "above-underlay fixed right-5 bottom-18 z-30 flex size-11 cursor-pointer items-center justify-center rounded-full border bg-card text-muted-foreground shadow-sm hover:bg-primary/10 hover:text-primary print:hidden",
        isOpen && "pointer-events-none opacity-0",
        isScrollingDown && "max-sm:pointer-events-none max-sm:opacity-0",
        className,
      )}
    >
      <List className="h-4.5 w-4.5" />
    </button>
  );
}

function TocList({
  headings,
  activeId,
  onSelect,
}: {
  headings: TocHeading[];
  activeId: string | null;
  onSelect?: () => void;
}) {
  const listRef = useRef<HTMLElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);

  // 표시 막대 하나가 지금 읽는 항목으로 미끄러져 간다. 항목마다 줄 수가 달라 위치를 재서 옮긴다.
  const placeMarker = () => {
    const list = listRef.current;
    const marker = markerRef.current;
    const active = list?.querySelector<HTMLElement>("[aria-current]");
    if (!list || !marker || !active) return;
    const { offsetTop: top, offsetHeight: height } = active;
    marker.style.translate = `0 ${top}px`;
    marker.style.height = `${height}px`;
    // 목차가 길면 읽는 항목이 목록 밖에 있을 수 있다. scrollIntoView는 읽던 글까지 움직여 쓰지 않는다.
    const isSeen =
      top >= list.scrollTop &&
      top + height <= list.scrollTop + list.clientHeight;
    if (!isSeen) list.scrollTop = top - (list.clientHeight - height) / 2;
  };
  // biome-ignore lint/correctness/useExhaustiveDependencies: 읽는 항목이 바뀔 때만 다시 잰다
  useLayoutEffect(placeMarker, [activeId, headings]);
  useWindowEvent("resize", placeMarker);

  return (
    <nav
      ref={listRef}
      className="relative max-h-[60vh] overflow-auto border-border border-l sm:max-h-[calc(100vh-12rem)]"
      aria-label="목차"
    >
      <span
        ref={markerRef}
        aria-hidden="true"
        className="absolute top-0 left-0 w-0.5 bg-primary transition-[translate] duration-250 ease-out motion-reduce:transition-none"
      />
      {headings.map((heading) => {
        const isActive = activeId === heading.id;
        return (
          <a
            key={heading.id}
            href={`#${encodeURIComponent(heading.id)}`}
            onClick={onSelect}
            className={cn(
              "block pointer-coarse:py-3 py-1.5 pr-2 pl-4 text-sm leading-snug no-underline transition-colors",
              isActive
                ? "font-medium text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
            aria-current={isActive ? "location" : undefined}
          >
            {heading.text}
          </a>
        );
      })}
    </nav>
  );
}

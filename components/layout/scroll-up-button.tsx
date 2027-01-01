"use client";

import { useIsomorphicEffect, useWindowEvent } from "@mantine/hooks";
import { ArrowUp } from "lucide-react";
import { useState } from "react";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { isReducedMotion } from "@/lib/reduced-motion";
import { cn } from "@/lib/utils";

/** 한 화면 이상 내려왔을 때만 보인다. 맨 위에서는 누를 일이 없고 본문 끝 글자를 가리기만 한다. */
export function ScrollUpButton() {
  const [isVisible, setIsVisible] = useState(false);
  const isScrollingDown = useScrollDirection() === "down";
  const update = () => setIsVisible(window.scrollY > window.innerHeight);

  useIsomorphicEffect(update, []);
  useWindowEvent("scroll", update, { passive: true });

  return (
    <button
      type="button"
      onClick={() => {
        const behavior = isReducedMotion() ? "auto" : "smooth";
        window.scrollTo({ top: 0, behavior });
      }}
      aria-label="맨 위로 이동"
      inert={!isVisible}
      className={cn(
        "above-underlay fixed right-5 bottom-5 z-30 flex size-11 cursor-pointer items-center justify-center rounded-full border bg-card text-muted-foreground shadow-sm hover:bg-primary hover:text-primary-foreground print:hidden",
        isVisible ? "opacity-100" : "opacity-0",
        isScrollingDown && "max-sm:pointer-events-none max-sm:opacity-0",
      )}
    >
      <ArrowUp size={18} strokeWidth={2.5} />
    </button>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** 홈의 섹션과 검색 결과 제목이 같이 쓴다. */
export function SectionHeading({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <h2
      className={cn(
        "font-bold text-foreground text-xl tracking-tight md:text-2xl",
        className,
      )}
    >
      {children}
    </h2>
  );
}

import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** 놀이 페이지의 큰 버튼. 한 화면에서 가장 중요한 일 하나만 primary로 둔다. */
export function PlayButton({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: "primary" | "secondary" }) {
  return (
    <button
      type="button"
      className={cn(
        "press flex h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 font-semibold disabled:cursor-default disabled:opacity-50",
        variant === "primary"
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : "bg-foreground/6 text-foreground hover:bg-foreground/10",
        className,
      )}
      {...props}
    />
  );
}

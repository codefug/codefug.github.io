import type { ComponentProps, KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

/** 엔터를 누르면 같은 묶음(fieldset)의 다음 칸으로 간다. 마지막 칸에서는 자판을 내린다. */
function moveToNext(event: KeyboardEvent<HTMLInputElement>) {
  // 한글을 조합하는 중에 누른 엔터는 글자를 확정하는 데 쓰인다.
  if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
  event.preventDefault();
  const input = event.currentTarget;
  const inputs = [
    ...(input.closest("fieldset")?.querySelectorAll("input") ?? []),
  ];
  const next = inputs[inputs.indexOf(input) + 1];
  if (next) next.focus();
  else input.blur();
}

export function EntryInput({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      type="text"
      autoComplete="off"
      enterKeyHint="next"
      onKeyDown={moveToNext}
      className={cn(
        // 16px보다 작으면 아이폰이 칸을 누를 때 화면을 확대한다.
        "h-12 w-full min-w-0 rounded-xl bg-muted px-4 font-typed text-base placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary",
        className,
      )}
      {...props}
    />
  );
}

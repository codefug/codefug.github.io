import { cn } from "@/lib/utils";

/** 브라우저가 계산하기 전에 자리를 잡아 두는 회색 칸. 크기는 들어올 내용과 같게 준다. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("rounded bg-muted motion-safe:animate-pulse", className)}
    />
  );
}

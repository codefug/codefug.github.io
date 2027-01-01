import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/** 사이드바 링크는 모두 이 컴포넌트를 쓴다. */
export function SidebarLink({
  className,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & LinkProps<string>) {
  return (
    <Link
      className={cn(
        "rounded-md px-3 py-1.5 text-sidebar-foreground/70 text-sm transition-colors",
        "hover:bg-primary/10 hover:text-primary",
        "dark:hover:bg-primary/20 dark:hover:text-sidebar-foreground",
        className,
      )}
      {...props}
    />
  );
}

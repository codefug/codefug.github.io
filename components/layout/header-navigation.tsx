"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { memo, useId } from "react";
import { LinkPending } from "@/components/layout/link-pending";
import {
  getNavigationItems,
  type NavigationItem,
} from "@/constants/navigation";
import { isSamePath } from "@/constants/path";
import { cn } from "@/lib/utils";
import { useUsedTags } from "@/provider/used-tags-provider";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";

/** 메뉴 위를 지나가기만 할 때는 설명이 뜨지 않게 한다. */
const TOOLTIP_DELAY_MS = 150;

export const HeaderNavigation = memo(function HeaderNavigation() {
  const usedTags = useUsedTags();

  return (
    <TooltipProvider delay={TOOLTIP_DELAY_MS}>
      <nav className="flex items-center gap-1 font-semibold text-sm md:text-base">
        {getNavigationItems(usedTags).map((item) => {
          // 모바일에서는 메뉴 버튼 안에 있으므로 숨긴다. 아이콘 하나로 자리를 적게 차지하는 검색만 남긴다.
          const visibility = item.icon ? undefined : "hidden md:block";

          return (
            <NavigationLinkItem
              key={item.label}
              item={item}
              className={visibility}
            />
          );
        })}
      </nav>
    </TooltipProvider>
  );
});

function ActiveUnderline() {
  return (
    <span
      className="absolute bottom-0 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-primary"
      aria-hidden="true"
    />
  );
}

function NavigationLinkItem({
  item,
  className,
}: {
  item: NavigationItem;
  className?: string;
}) {
  const pathName = usePathname();
  const isActive = isSamePath(pathName, item.href);
  const Icon = item.icon;
  const descriptionId = useId();

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Link
            href={item.href}
            className={cn(
              "relative rounded-md px-2 py-1 text-muted-foreground transition-colors hover:text-foreground",
              isActive && "text-foreground",
              // 그림은 그대로 두고 누르는 자리만 손가락 크기(44px)로 넓힌다.
              Icon && "-m-1.5 flex size-11 items-center justify-center p-0",
              className,
            )}
            aria-label={item.ariaLabel}
            aria-current={isActive ? "page" : undefined}
            aria-describedby={descriptionId}
          />
        }
      >
        <LinkPending />
        {Icon ? <Icon className="size-5" aria-hidden="true" /> : item.label}
        {isActive && <ActiveUnderline />}
        {/* Base UI의 툴팁은 눈으로 보는 용도라 화면 낭독기에는 설명이 가지 않는다. */}
        <span id={descriptionId} hidden>
          {item.description}
        </span>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="max-w-52 text-center">
        <span className="font-semibold">{item.label}</span>
        <span className="block font-normal opacity-80">{item.description}</span>
      </TooltipContent>
    </Tooltip>
  );
}

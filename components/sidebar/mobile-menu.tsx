"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { LinkPending } from "@/components/layout/link-pending";
import { useSidebar } from "@/components/ui/sidebar";
import {
  CATEGORY_SECTION_ORDER,
  type CategorySectionId,
  getGroup,
  getSection,
  resolveTagLabel,
  toGroupSlug,
} from "@/constants/categories";
import { getNavigationItems } from "@/constants/navigation";
import { isSamePath, PATH } from "@/constants/path";
import { useCloseRequest } from "@/hooks/use-close-request";
import { cn } from "@/lib/utils";
import { useUsedTags } from "@/provider/used-tags-provider";

/** 위쪽 메뉴에 이미 있는 대분류. */
const SECTIONS_IN_MENU: readonly CategorySectionId[] = ["series", "me"];

type Topic = { label: string; href: Route };

/** 대분류마다 글이 있는 주제만 고른다. 전용 페이지가 있는 그룹은 그 페이지로 보낸다. */
function listTopics(sectionId: CategorySectionId, usedTags: string[]): Topic[] {
  return getSection(sectionId).groups.flatMap((group) => {
    const tags = group.tags.filter((tag) => usedTags.includes(tag));
    if (tags.length === 0) return [];
    if (group.hasPage) {
      return {
        label: getGroup(group.id).label,
        href: PATH.GROUP_DETAIL(toGroupSlug(group.id)),
      };
    }
    return tags.map((tag) => ({
      label: resolveTagLabel(tag),
      href: PATH.CATEGORY_DETAIL(tag),
    }));
  });
}

/**
 * 좁은 화면의 메뉴. 위쪽 버튼을 누른 손이 멀리 가지 않게 버튼이 있던 자리에서 아래로 펼친다.
 * 닫기 버튼도 여는 버튼과 같은 자리에 있다. 넓은 화면은 app-sidebar.tsx가 맡는다.
 * lazy-mobile-menu.tsx로 불러 처음 열 때 받는다.
 */
export function MobileMenu() {
  const usedTags = useUsedTags();
  const { openMobile, setOpenMobile } = useSidebar();
  const close = () => setOpenMobile(false);
  useCloseRequest(openMobile, close);

  return (
    <Dialog.Root open={openMobile} onOpenChange={setOpenMobile}>
      <Dialog.Portal>
        <Dialog.Backdrop className="menu-backdrop fixed inset-0 z-40 bg-black/40" />
        <Dialog.Popup className="menu-panel fixed inset-x-0 top-0 z-50 max-h-dvh overflow-y-auto overscroll-contain rounded-b-3xl bg-background px-4 pt-4 pb-6 shadow-xl outline-none">
          <div className="mb-3 flex items-center gap-4">
            <Dialog.Close
              aria-label="메뉴 닫기"
              className="press -m-1.5 flex size-11 cursor-pointer items-center justify-center rounded-lg hover:bg-accent"
            >
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
            <Dialog.Title className="font-bold text-lg">메뉴</Dialog.Title>
          </div>
          <nav aria-label="전체 메뉴">
            <ul className="grid grid-cols-2 gap-2">
              {getNavigationItems(usedTags).map(
                ({ label, summary, href, ariaLabel, icon }) =>
                  // 검색은 헤더에 늘 보인다.
                  icon ? null : (
                    <li key={label}>
                      <MenuLink
                        href={href}
                        onNavigate={close}
                        ariaLabel={ariaLabel}
                        className="flex h-full flex-col rounded-2xl px-4 py-3.5"
                      >
                        <span className="font-semibold">{label}</span>
                        <span className="mt-0.5 text-muted-foreground text-sm leading-snug">
                          {summary}
                        </span>
                      </MenuLink>
                    </li>
                  ),
              )}
            </ul>
            {CATEGORY_SECTION_ORDER.filter(
              (sectionId) => !SECTIONS_IN_MENU.includes(sectionId),
            ).map((sectionId) => {
              const topics = listTopics(sectionId, usedTags);
              if (topics.length === 0) return null;
              return (
                <section key={sectionId} className="mt-6">
                  <h3 className="mb-2 font-medium text-muted-foreground text-sm">
                    {getSection(sectionId).label}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {topics.map(({ label, href }) => (
                      <li key={href}>
                        <MenuLink
                          href={href}
                          onNavigate={close}
                          className="flex h-11 items-center rounded-full px-4 text-sm"
                        >
                          {label}
                        </MenuLink>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function MenuLink({
  href,
  ariaLabel,
  onNavigate,
  className,
  children,
}: {
  href: Route;
  ariaLabel?: string;
  onNavigate: () => void;
  className: string;
  children: ReactNode;
}) {
  const isCurrent = isSamePath(usePathname(), href);

  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-label={ariaLabel}
      aria-current={isCurrent ? "page" : undefined}
      className={cn(
        "press bg-muted hover:bg-foreground/10",
        isCurrent && "text-primary",
        className,
      )}
    >
      <LinkPending />
      {children}
    </Link>
  );
}

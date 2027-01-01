"use client";

import Image from "next/image";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";
import { IMAGE } from "@/constants/image";
import { AUTHOR_NAME, AUTHOR_ROLE } from "@/constants/site";
import { CategoryTree, type SidebarPost } from "./category-tree";
import { LazyMobileMenu } from "./lazy-mobile-menu";

export default function AppSidebar({ posts }: { posts: SidebarPost[] }) {
  const { isMobile } = useSidebar();

  if (isMobile) return <LazyMobileMenu />;

  return (
    <Sidebar>
      <SidebarHeader className="p-0">
        <div className="flex flex-col items-center gap-3 border-sidebar-border border-b px-4 pt-8 pb-6">
          <Image
            src={IMAGE.PROFILE}
            alt={"이승현 프로필 사진"}
            width={64}
            height={64}
            className="h-16 w-16 shrink-0 rounded-full bg-primary/10 object-cover ring-2 ring-primary/40 ring-offset-2 ring-offset-sidebar"
          />
          <div className="text-center">
            <p className="font-semibold text-sidebar-foreground text-sm">
              {AUTHOR_NAME}
            </p>
            <p className="mt-0.5 text-muted-foreground text-xs">
              {AUTHOR_ROLE}
            </p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="gap-0" style={{ scrollbarWidth: "none" }}>
        <CategoryTree posts={posts} />
      </SidebarContent>
    </Sidebar>
  );
}

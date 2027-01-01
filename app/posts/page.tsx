import type { Metadata } from "next";
import { PageTransition } from "@/components/layout/page-transition";
import { AllPosts } from "@/components/post-gallery/all-posts";
import { createAlternateLinks } from "@/components/seo/utils";
import { PATH } from "@/constants/path";
import { getFrontMatterList } from "@/lib/posts";

export function generateMetadata(): Metadata {
  return {
    title: "전체 글",
    description: "지금까지 쓴 모든 글을 최신순으로 모았습니다.",
    alternates: createAlternateLinks(PATH.POSTS),
  };
}

export default function Page() {
  return (
    <PageTransition>
      <AllPosts posts={getFrontMatterList()} />
    </PageTransition>
  );
}

import type { Metadata } from "next";
import { PageTransition } from "@/components/layout/page-transition";
import PostSearch from "@/components/post-gallery/post-search";
import { createAlternateLinks } from "@/components/seo/utils";
import { PATH } from "@/constants/path";
import { getFrontMatterList } from "@/lib/posts";

export function generateMetadata(): Metadata {
  return {
    title: "글 검색",
    alternates: createAlternateLinks(PATH.SEARCH),
  };
}

export default function Page() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-5xl px-4">
        <PostSearch posts={getFrontMatterList()} />
      </div>
    </PageTransition>
  );
}

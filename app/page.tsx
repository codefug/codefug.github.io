import type { Metadata } from "next";
import { FeaturedPosts } from "@/components/home/featured-posts";
import { HeroSection } from "@/components/home/hero-section";
import { PageTransition } from "@/components/layout/page-transition";
import { RecentPosts } from "@/components/post-gallery/recent-posts";
import { OccasionBanner } from "@/components/seasonal/occasion-banner";
import { StructuredData } from "@/components/seo/structured-data";
import { createBlogItemListStructuredData } from "@/components/seo/utils";
import SeriesSection from "@/components/series/series-section";
import { getSection, matchesFacet } from "@/constants/categories";
import { AUTHOR_HANDLE, AUTHOR_NAME } from "@/constants/site";
import { buildSeriesSummaries } from "@/lib/post-grouping";
import { getFrontMatterList } from "@/lib/posts";
import type { FrontMatter } from "@/types/post";

const TECH_COUNT = 6;

export const metadata: Metadata = {
  // 검색 결과와 탭에 보이는 제목. 공유 그림과 설치한 앱의 이름은 SITE_TITLE을 그대로 쓴다.
  title: `${AUTHOR_NAME}(${AUTHOR_HANDLE}) 블로그`,
};

function isMePost(post: FrontMatter): boolean {
  return matchesFacet({ kind: "section", id: "me" }, post.categories);
}

/** 프로젝트 소개 글은 사이드바 Projects에 모아 두고, 홈의 기술 목록에는 섞지 않는다. */
function isProjectPost(post: FrontMatter): boolean {
  return matchesFacet({ kind: "section", id: "project" }, post.categories);
}

export default function Home() {
  const posts = getFrontMatterList();
  const featuredPosts = posts.filter((post) => post.featured);
  // 대표 글도 빼지 않고 날짜순으로 보인다. 그림이 위에 한 번 더 있으므로 글로 이어지는 전환은 위쪽이 맡는다.
  const techPosts = posts
    .filter((post) => !isMePost(post) && !isProjectPost(post))
    .slice(0, TECH_COUNT)
    .map((post) => ({ ...post, isCoverRepeated: post.featured }));
  const mePosts = posts.filter(isMePost);

  return (
    <PageTransition>
      <div>
        <StructuredData jsonLd={createBlogItemListStructuredData(posts)} />
        <div className="mx-auto w-full max-w-5xl px-4">
          <OccasionBanner />
          <HeroSection />
          <FeaturedPosts posts={featuredPosts} />
          {/* 그룹별 섹션은 1~2편짜리 토막이 되므로 홈은 기술과 Me 두 덩어리로만 나눈다. */}
          <div>
            <SeriesSection seriesList={buildSeriesSummaries(posts)} />
            <RecentPosts
              title="기술"
              postInfoList={techPosts}
              allPostCount={posts.length}
            />
            <RecentPosts
              title={getSection("me").label}
              postInfoList={mePosts}
            />
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

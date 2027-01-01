import "@/public/styles/github-dark.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GtmPageView } from "@/components/gtm/gtm-page-view";
import { PageTransition } from "@/components/layout/page-transition";
import { PostCardSection } from "@/components/post/post-card-section";
import { PostContent } from "@/components/post/post-content";
import { PostHeader } from "@/components/post/post-header";
import {
  PostUnderlay,
  type UnderlayPost,
} from "@/components/post/post-underlay";
import { SeriesNav } from "@/components/post/series-nav";
import TableOfContents from "@/components/post/table-of-contents";
import { StructuredData } from "@/components/seo/structured-data";
import {
  createAlternateLinks,
  createBlogPostStructuredData,
  defaultOpenGraph,
} from "@/components/seo/utils";
import { IMAGE } from "@/constants/image";
import { PATH } from "@/constants/path";
import {
  getAdjacentPosts,
  getFrontMatterList,
  getPostFrontMattersById,
  getRecentPosts,
  getRelatedPosts,
  getSeriesPosts,
} from "@/lib/posts";
import type { FrontMatter } from "@/types/post";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const frontMatter = getPostFrontMattersById(id);

  if (!frontMatter) {
    return {
      alternates: createAlternateLinks(PATH.POST_DETAIL(id)),
      robots: { index: false, follow: false },
    };
  }

  return {
    title: frontMatter.title,
    description: frontMatter.excerpt,
    alternates: createAlternateLinks(PATH.POST_DETAIL(id)),
    openGraph: {
      ...defaultOpenGraph,
      title: frontMatter.title,
      description: frontMatter.excerpt,
      // metadataBase가 layout에 있어서 상대 경로가 절대 URL로 해석된다.
      url: PATH.POST_DETAIL(id),
      type: "article",
      publishedTime: frontMatter.date,
      images: [IMAGE.POST_OG(id)],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const frontMatterData = getPostFrontMattersById(id);
  if (!frontMatterData) notFound();

  const structuredData = createBlogPostStructuredData({
    id,
    title: frontMatterData.title,
    excerpt: frontMatterData.excerpt,
    date: frontMatterData.date,
    thumbnailImageUrl: IMAGE.POST_OG(id),
  });

  const seriesPosts = getSeriesPosts(frontMatterData);
  // 한 페이지에 같은 글이 두 번 나오지 않도록, 시리즈 목록과 관련 글에 있는 글은 최신 글에서 뺀다.
  const related = getRelatedPosts(frontMatterData);
  const recent = getRecentPosts([
    id,
    ...[...seriesPosts, ...related].map((post) => post.id),
  ]);

  const underlay = pickUnderlayPosts(getAdjacentPosts(frontMatterData), [
    ...related,
    ...recent,
  ]);

  return (
    <PageTransition>
      {/* biome-ignore lint/plugin: prose-invert는 시맨틱 토큰으로 대신할 수 없다. */}
      <div className="prose dark:prose-invert mx-auto mb-10 max-w-full">
        <section className="mx-auto w-full max-w-5xl px-4">
          <GtmPageView slug={id} />
          <StructuredData jsonLd={structuredData} />
          {/* 한글 본문은 한 줄이 45자 안팎일 때 읽기 편하다. 넓은 화면에서도 본문 폭을 그 정도로 묶는다. */}
          <article className="relative mx-auto w-full max-w-180">
            <PostHeader frontMatter={frontMatterData} />
            <SeriesNav currentId={id} posts={seriesPosts} />
            <section className="min-w-0 max-w-full">
              <PostContent postId={id} />
            </section>
            <PostUnderlay {...underlay} />
            <TableOfContents />
          </article>
          <PostCardSection title="관련 글" posts={related} />
          <PostCardSection title="최신 글" posts={recent} />
        </section>
      </div>
    </PageTransition>
  );
}

/** 연재는 앞뒤 편으로, 나머지는 앞뒤 글로 잇는다. 마지막 편이거나 가장 새 글이면 다음 자리에 가까운 글을 권한다. */
function pickUnderlayPosts(
  { previous, next, isSeries }: ReturnType<typeof getAdjacentPosts>,
  suggestions: FrontMatter[],
): { previous: UnderlayPost | null; next: UnderlayPost | null } {
  const unit = isSeries ? "편" : "글";
  const toPost = (label: string, post?: FrontMatter | null) =>
    post ? { id: post.id, title: post.title, label } : null;

  return {
    previous: toPost(`이전 ${unit}`, previous),
    next:
      toPost(`다음 ${unit}`, next) ??
      toPost(
        "이어서 읽기 좋은 글",
        suggestions.find((post) => post.id !== previous?.id),
      ),
  };
}

export function generateStaticParams() {
  // 숨긴 글은 페이지 자체를 만들지 않는다. 목록에서만 빼면 주소로는 계속 열린다.
  return getFrontMatterList().map(({ id }) => ({ id }));
}

export const dynamicParams = false;

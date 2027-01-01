import type { Metadata } from "next";
import { PageTransition } from "@/components/layout/page-transition";
import { createAlternateLinks } from "@/components/seo/utils";
import { SeriesList } from "@/components/series/series-list";
import { PATH } from "@/constants/path";
import { buildSeriesSummaries } from "@/lib/post-grouping";
import { getFrontMatterList } from "@/lib/posts";

export function generateMetadata(): Metadata {
  return {
    title: "시리즈",
    description:
      "앞 글이 남긴 문제를 다음 글에서 풉니다. 1편부터 순서대로 읽어 보세요.",
    alternates: createAlternateLinks(PATH.SERIES),
  };
}

export default function Page() {
  const seriesList = buildSeriesSummaries(getFrontMatterList());

  return (
    <PageTransition>
      <SeriesList seriesList={seriesList} />
    </PageTransition>
  );
}

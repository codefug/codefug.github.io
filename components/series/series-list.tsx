import { sumBy } from "es-toolkit";
import type { SeriesSummary } from "@/lib/post-grouping";
import SeriesCard from "./series-card";

export function SeriesList({ seriesList }: { seriesList: SeriesSummary[] }) {
  const totalPosts = sumBy(seriesList, (series) => series.posts.length);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8">
      <header className="mb-8">
        <h1 className="mb-2 font-bold text-2xl md:text-3xl">시리즈</h1>
        <p className="text-muted-foreground">
          앞 글이 남긴 문제를 다음 글에서 풉니다. 1편부터 순서대로 읽어 보세요.
        </p>
        <p className="mt-2 text-muted-foreground text-sm">
          시리즈 {seriesList.length}개, 글 {totalPosts}편
        </p>
      </header>

      <div className="flex flex-col gap-3">
        {seriesList.map((series) => (
          <SeriesCard key={series.slug} {...series} />
        ))}
      </div>
    </div>
  );
}

import Link from "next/link";
import { PATH } from "@/constants/path";
import type { SeriesSummary } from "@/lib/post-grouping";
import { SectionHeading } from "../ui/section-heading";
import SeriesCard from "./series-card";

export default function SeriesSection({
  seriesList,
}: {
  seriesList: SeriesSummary[];
}) {
  if (seriesList.length === 0) return null;

  return (
    <section className="mb-20">
      <div className="mb-6">
        <div className="flex items-baseline justify-between gap-4">
          <SectionHeading>시리즈</SectionHeading>
          <Link
            href={PATH.SERIES}
            className="-my-2 shrink-0 py-2 text-muted-foreground text-sm transition-colors hover:text-primary"
          >
            전체 보기 →
          </Link>
        </div>
        <p className="mt-1 text-muted-foreground text-sm">
          앞 글이 남긴 문제를 다음 글에서 풉니다. 1편부터 순서대로 읽어 보세요.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {seriesList.map((series) => (
          <SeriesCard key={series.slug} {...series} />
        ))}
      </div>
    </section>
  );
}

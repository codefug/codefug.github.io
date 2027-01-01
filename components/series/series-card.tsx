import Link from "next/link";
import { LinkPending } from "@/components/layout/link-pending";
import { requireSeriesInfo } from "@/constants/categories";
import { PATH } from "@/constants/path";
import type { FrontMatter } from "@/types/post";

export default function SeriesCard({
  slug,
  posts,
}: {
  slug: string;
  posts: FrontMatter[];
}) {
  const { name, description } = requireSeriesInfo(slug);

  return (
    <Link
      href={PATH.SERIES_DETAIL(slug)}
      className="group press reveal flex flex-col rounded-2xl bg-muted/60 p-6 transition-colors hover:bg-muted"
    >
      <LinkPending />
      <span className="font-medium text-primary text-sm">{posts.length}편</span>
      <h3 className="mt-1.5 font-bold text-lg leading-snug transition-colors group-hover:text-primary">
        {name}
      </h3>
      <p className="mt-2 line-clamp-3 text-muted-foreground text-sm leading-relaxed">
        {description}
      </p>
    </Link>
  );
}

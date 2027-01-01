import { resolveTagLabel } from "@/constants/categories";
import type { FrontMatter } from "@/types/post";

/** 제목 위에 붙는 첫 분류 이름. 연재면 몇 번째 편인지도 함께 보인다. */
export function PostLabel({ post }: { post: FrontMatter }) {
  const { categories, seriesOrder } = post;

  return (
    <span className="flex items-center gap-1.5 font-medium text-primary text-sm">
      <span className="truncate">{resolveTagLabel(categories[0])}</span>
      {seriesOrder && (
        <span className="shrink-0 text-muted-foreground tabular-nums">
          {seriesOrder.index}/{seriesOrder.total}
        </span>
      )}
    </span>
  );
}

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { LinkPending } from "@/components/layout/link-pending";
import { PATH } from "@/constants/path";
import { cn } from "@/lib/utils";
import type { FrontMatter } from "@/types/post";

/** 연재 글 머리에서 전체 편을 펼쳐 보고 옮겨 갈 수 있게 한다. 시리즈 이름은 바로 위 분류에 이미 있다. */
export function SeriesNav({
  currentId,
  posts,
}: {
  currentId: string;
  posts: FrontMatter[];
}) {
  if (posts.length < 2) return null;

  const order = posts.findIndex((post) => post.id === currentId) + 1;

  return (
    <details className="series-nav group not-prose mb-12 rounded-xl border border-border print:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-3.5 text-sm transition-colors hover:bg-muted/60 [&::-webkit-details-marker]:hidden">
        <span className="font-medium">
          시리즈 {posts.length}편 중 {order}편
        </span>
        <span className="flex items-center gap-1 text-muted-foreground">
          전체 목록
          <ChevronDown
            className="h-4 w-4 transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </span>
      </summary>
      <ol className="border-border border-t p-2">
        {posts.map((post, index) => {
          const isCurrent = post.id === currentId;
          return (
            <li key={post.id}>
              <Link
                href={PATH.POST_DETAIL(post.id)}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "flex gap-3 rounded-lg px-2 py-3 text-sm leading-snug transition-colors hover:bg-muted/60",
                  isCurrent ? "font-semibold text-primary" : "text-foreground",
                )}
              >
                <LinkPending />
                <span className="w-4 shrink-0 text-right text-muted-foreground tabular-nums">
                  {index + 1}
                </span>
                {post.title}
              </Link>
            </li>
          );
        })}
      </ol>
    </details>
  );
}

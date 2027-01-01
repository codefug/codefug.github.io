import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PATH } from "@/constants/path";
import type { FrontMatter } from "@/types/post";
import { SectionHeading } from "../ui/section-heading";
import PostGallery from "./post-gallery";

/** 카드가 한 줄을 채우지 못하면 빈자리가 커서 줄 목록으로 보인다. */
const MIN_GRID_COUNT = 3;

export function RecentPosts({
  title,
  postInfoList,
  allPostCount,
}: {
  title: string;
  postInfoList: FrontMatter[];
  /** 주면 전체 글 목록으로 가는 링크를 단다. */
  allPostCount?: number;
}) {
  if (postInfoList.length === 0) return null;

  return (
    <section className="mb-20">
      <div className="mb-6 flex items-center justify-between gap-4">
        <SectionHeading>{title}</SectionHeading>
        {allPostCount !== undefined && (
          <Link
            href={PATH.POSTS}
            className="group -my-2 inline-flex shrink-0 items-center gap-1 py-2 text-muted-foreground text-sm transition-colors hover:text-primary"
          >
            {`전체 ${allPostCount}편 보기`}
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
      <PostGallery
        postInfoList={postInfoList}
        viewMode={postInfoList.length < MIN_GRID_COUNT ? "list" : "grid"}
      />
    </section>
  );
}

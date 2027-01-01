"use client";

import { ChevronDown } from "lucide-react";
import { memo, type ReactNode, useState, ViewTransition } from "react";
import type { ViewMode } from "@/hooks/use-view-mode";
import type { FrontMatter } from "@/types/post";
import PostCard from "../post-card/post-card";
import PostListItem from "../post-card/post-list-item";

/** 글을 읽고 돌아왔을 때 보던 자리가 남도록, 웬만하면 버튼 없이 한 번에 보인다. */
const POST_ITEM_PER_PAGE = 24;

const PostGallery = memo(function PostGallery({
  postInfoList,
  viewMode = "grid",
  moreLabel,
}: {
  postInfoList: FrontMatter[];
  viewMode?: ViewMode;
  /** 더 보기 버튼 문구. 없으면 전부 렌더한다. */
  moreLabel?: string;
}) {
  const [page, setPage] = useState(1);

  const visibleList = moreLabel
    ? postInfoList.slice(0, page * POST_ITEM_PER_PAGE)
    : postInfoList;

  const hasMore = visibleList.length < postInfoList.length;

  return (
    <>
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {visibleList.map((postInfo) => (
            <GalleryItem key={postInfo.id}>
              <PostCard post={postInfo} />
            </GalleryItem>
          ))}
        </div>
      ) : (
        <div className="-mt-6 flex flex-col divide-y divide-border">
          {visibleList.map((postInfo) => (
            <GalleryItem key={postInfo.id}>
              <PostListItem post={postInfo} />
            </GalleryItem>
          ))}
        </div>
      )}
      {hasMore && moreLabel && (
        <button
          type="button"
          onClick={() => setPage((p) => p + 1)}
          className="press mt-8 flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-muted font-medium text-sm hover:bg-foreground/10"
        >
          {moreLabel}
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </>
  );
});

/** 분류를 고르면 빠지는 글은 사라지고 남는 글은 새 자리로 옮겨 간다. */
function GalleryItem({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      enter="item-enter"
      exit="item-exit"
      update="item-move"
      default="none"
    >
      <div className="reveal">{children}</div>
    </ViewTransition>
  );
}

export default PostGallery;

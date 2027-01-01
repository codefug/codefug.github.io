import Image from "next/image";
import { ViewTransition } from "react";
import { cn } from "@/lib/utils";
import type { FrontMatter } from "@/types/post";

/** 사진은 자리를 꽉 채우고, 그림과 포스터는 잘리지 않게 여백을 두고 담는다. */
function isPhoto({ cover, coverFit }: FrontMatter): boolean {
  return (
    cover !== undefined && !cover.endsWith(".svg") && coverFit !== "contain"
  );
}

/** 목록의 썸네일과 글 머리의 그림이 이 이름으로 짝지어져, 글을 열면 하나로 이어져 움직인다. */
export function PostThumbnail({
  post,
  isPriority = false,
}: {
  post: FrontMatter;
  /** 처음부터 화면에 보이는 자리면 미루지 않고 받는다. */
  isPriority?: boolean;
}) {
  return (
    <ViewTransition
      name={post.isCoverRepeated ? undefined : `cover-${post.id}`}
      share="cover"
      default="none"
    >
      <div className="relative h-full w-full overflow-hidden rounded-[inherit] bg-primary/10">
        {post.cover && (
          <Image
            src={post.cover}
            alt=""
            aria-hidden
            fill
            loading={isPriority ? "eager" : "lazy"}
            className={cn(
              "transition-transform duration-300 group-hover:scale-[1.03]",
              isPhoto(post) ? "object-cover" : "object-contain p-[4%]",
            )}
          />
        )}
      </div>
    </ViewTransition>
  );
}

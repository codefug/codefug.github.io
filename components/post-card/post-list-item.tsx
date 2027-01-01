import Link from "next/link";
import { LinkPending } from "@/components/layout/link-pending";
import { PATH } from "@/constants/path";
import type { FrontMatter } from "@/types/post";
import { PostLabel } from "./post-label";
import { PostMeta } from "./post-meta";
import { PostThumbnail } from "./post-thumbnail";

export default function PostListItem({ post }: { post: FrontMatter }) {
  const { id, title, excerpt } = post;

  return (
    <Link
      href={PATH.POST_DETAIL(id)}
      aria-label={`${title} 글 읽기`}
      rel="bookmark"
      className="group press flex items-start justify-between gap-4 py-6 sm:gap-10"
    >
      <LinkPending />
      <div className="flex min-w-0 flex-1 flex-col">
        <PostLabel post={post} />
        <h2 className="mt-1.5 line-clamp-2 font-bold text-lg leading-snug transition-colors group-hover:text-primary sm:text-xl">
          {title}
        </h2>
        <p className="mt-1.5 line-clamp-2 text-muted-foreground text-sm leading-relaxed sm:text-base">
          {excerpt}
        </p>
        <PostMeta
          date={post.date}
          readingTime={post.readingTime}
          className="mt-3"
        />
      </div>
      <div className="mt-1 aspect-square w-22 shrink-0 overflow-hidden rounded-xl sm:aspect-8/5 sm:w-52 sm:rounded-2xl">
        <PostThumbnail post={post} />
      </div>
    </Link>
  );
}

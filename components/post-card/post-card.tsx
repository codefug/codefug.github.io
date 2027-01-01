import Link from "next/link";
import { LinkPending } from "@/components/layout/link-pending";
import { PATH } from "@/constants/path";
import type { FrontMatter } from "@/types/post";
import { PostLabel } from "./post-label";
import { PostMeta } from "./post-meta";
import { PostThumbnail } from "./post-thumbnail";

export default function PostCard({ post }: { post: FrontMatter }) {
  const { id, title, excerpt } = post;

  return (
    <Link
      href={PATH.POST_DETAIL(id)}
      aria-label={`${title} 글 읽기`}
      rel="bookmark"
      className="group press flex flex-col"
    >
      <LinkPending />
      <div className="mb-4 aspect-8/5 overflow-hidden rounded-2xl">
        <PostThumbnail post={post} />
      </div>
      <PostLabel post={post} />
      <h2 className="mt-1.5 line-clamp-2 font-bold text-lg leading-snug transition-colors group-hover:text-primary">
        {title}
      </h2>
      <p className="mt-1.5 line-clamp-2 text-muted-foreground text-sm leading-relaxed">
        {excerpt}
      </p>
      <PostMeta
        date={post.date}
        readingTime={post.readingTime}
        className="mt-3"
      />
    </Link>
  );
}

import Link from "next/link";
import { LinkPending } from "@/components/layout/link-pending";
import { PATH } from "@/constants/path";
import type { FrontMatter } from "@/types/post";
import { PostLabel } from "../post-card/post-label";
import { PostMeta } from "../post-card/post-meta";
import { PostThumbnail } from "../post-card/post-thumbnail";
import { SectionHeading } from "../ui/section-heading";

/** 직접 고른 글을 홈에서 가장 큰 그림으로 보인다. 누르면 그림이 글 머리로 이어진다. */
export function FeaturedPosts({ posts }: { posts: FrontMatter[] }) {
  if (posts.length === 0) return null;

  return (
    <section className="mb-20">
      <SectionHeading className="mb-6">대표 글</SectionHeading>
      <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2">
        {posts.map((post) => (
          <li key={post.id}>
            <Link
              href={PATH.POST_DETAIL(post.id)}
              className="group press flex flex-col"
            >
              <LinkPending />
              <div className="mb-5 aspect-8/5 overflow-hidden rounded-3xl">
                <PostThumbnail post={post} isPriority />
              </div>
              <PostLabel post={post} />
              <h3 className="mt-2 font-bold text-xl leading-snug tracking-tight transition-colors group-hover:text-primary md:text-2xl">
                {post.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-muted-foreground leading-relaxed">
                {post.excerpt}
              </p>
              <PostMeta
                date={post.date}
                readingTime={post.readingTime}
                className="mt-3"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

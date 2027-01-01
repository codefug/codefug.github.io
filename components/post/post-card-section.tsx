import PostCard from "@/components/post-card/post-card";
import type { FrontMatter } from "@/types/post";

/** 글 하단의 "관련 글", "최신 글"처럼 제목과 카드 격자로 된 섹션. 글이 없으면 그리지 않는다. */
export function PostCardSection({
  title,
  posts,
}: {
  title: string;
  posts: FrontMatter[];
}) {
  if (posts.length === 0) return null;

  return (
    <section className="not-prose mt-20">
      <h2 className="mb-6 font-bold text-xl tracking-tight md:text-2xl">
        {title}
      </h2>
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <div key={post.id} className="reveal">
            <PostCard post={post} />
          </div>
        ))}
      </div>
    </section>
  );
}

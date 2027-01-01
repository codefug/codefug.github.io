import { CalendarDays, Clock } from "lucide-react";
import Link from "next/link";
import { resolveTagLabel, tagHref } from "@/constants/categories";
import type { FrontMatter } from "@/types/post";
import { PostThumbnail } from "../post-card/post-thumbnail";
import { ShareButton } from "./share-button";

type Props = {
  frontMatter: FrontMatter;
};

export function PostHeader({ frontMatter }: Props) {
  const { title, categories, excerpt, date, readingTime } = frontMatter;

  return (
    <header className="not-prose mb-10 pt-6 md:pt-12">
      {/* teaser는 기술 로고라 카테고리와 중복되므로 쓰지 않는다. */}
      <ul className="mb-4 flex flex-wrap gap-x-4 gap-y-1 font-medium text-primary text-sm">
        {categories.map((category) => (
          <li key={category}>
            <Link
              href={tagHref(category)}
              className="py-3.5 underline-offset-4 hover:underline"
            >
              {resolveTagLabel(category)}
            </Link>
          </li>
        ))}
      </ul>

      <h1 className="mb-4 text-balance font-bold text-3xl leading-tight tracking-tight sm:text-4xl">
        {title}
      </h1>

      <p className="mb-6 text-lg text-muted-foreground leading-relaxed">
        {excerpt}
      </p>

      <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-sm">
        <span className="flex items-center gap-1.5">
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
          <time dateTime={date}>{date}</time>
        </span>
        {readingTime && (
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" aria-hidden="true" />약 {readingTime}분
          </span>
        )}
        <ShareButton title={title} />
      </div>

      {/* 사진 커버는 본문에도 나오므로 그림 커버만 머리에 세운다. */}
      {frontMatter.cover?.endsWith(".svg") && (
        <div className="mt-8 aspect-2/1 overflow-hidden rounded-2xl sm:aspect-5/2">
          <PostThumbnail post={frontMatter} isPriority />
        </div>
      )}
    </header>
  );
}

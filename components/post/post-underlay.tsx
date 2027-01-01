"use client";

import { useDebouncedValue, useIntersection } from "@mantine/hooks";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { LinkPending } from "@/components/layout/link-pending";
import { PATH } from "@/constants/path";
import { cn } from "@/lib/utils";

export type UnderlayPost = {
  id: string;
  title: string;
  /** "다음 편"처럼 제목 위에 보이는 짧은 말. */
  label: string;
};

/** 글 끝을 스치듯 지나 되돌아갈 때는 드러내지 않는다. */
const REVEAL_DELAY_MS = 300;

/**
 * 글을 다 읽으면 페이지의 아래쪽 끝이 조금 올라가며 밑에 깔려 있던 다음 글과 이전 글이 드러난다.
 * 토스의 underlay(https://toss.tech/article/deadend)를 따랐다. 할 일이 끝난 자리에서 다음 할 일을 보여 주는 장치라,
 * 버튼을 눌러 여는 창으로는 쓰지 않는다. 읽던 화면을 가리거나 잠그지 않는다.
 */
export function PostUnderlay({
  previous,
  next,
}: {
  previous: UnderlayPost | null;
  next: UnderlayPost | null;
}) {
  // 글 끝부터 페이지 맨 아래까지 드러나 있고, 글로 되돌아 올라가면 스스로 덮인다.
  const { ref: endRef, entry } = useIntersection({
    // 위쪽으로 넉넉히 늘려, 글 끝이 화면 위로 지나간 뒤에도 안에 있는 것으로 본다.
    rootMargin: "10000000px 0px 0px",
  });
  const isPastEnd = entry?.isIntersecting ?? false;
  const [hasSettled] = useDebouncedValue(isPastEnd, REVEAL_DELAY_MS);
  const isRevealed = isPastEnd && hasSettled;

  // 화면 아래에 떠 있는 버튼들도 페이지와 함께 올라가게 알린다.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-underlay", isRevealed);
    return () => document.documentElement.removeAttribute("data-underlay");
  }, [isRevealed]);

  return (
    <>
      <div ref={endRef} aria-hidden="true" className="h-px" />
      <nav
        aria-label="이전 글과 다음 글"
        inert={!isRevealed}
        data-revealed={isRevealed || undefined}
        className="underlay not-prose print:hidden"
      >
        {/* 페이지의 둥근 아래쪽 끝. */}
        <div className="underlay-edge" />
        <div className="underlay-window">
          <div className="underlay-content">
            <div className="mx-auto flex h-full max-w-5xl items-stretch px-2 sm:gap-6">
              {previous && <PostLink post={previous} direction="previous" />}
              {next && <PostLink post={next} direction="next" />}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

function PostLink({
  post,
  direction,
}: {
  post: UnderlayPost;
  direction: "previous" | "next";
}) {
  const isNext = direction === "next";
  const Icon = isNext ? ChevronRight : ChevronLeft;

  return (
    <Link
      href={PATH.POST_DETAIL(post.id)}
      rel={isNext ? "next" : "prev"}
      className={cn(
        "press flex items-center gap-2 px-2 text-white/60 hover:text-white",
        isNext
          ? "min-w-0 flex-1 justify-end text-right"
          : "shrink-0 sm:min-w-0 sm:flex-1",
      )}
    >
      <LinkPending />
      {!isNext && <Icon className="size-5 shrink-0" aria-hidden="true" />}
      <span className="min-w-0">
        <span className="block text-xs">{post.label}</span>
        <span
          className={cn(
            // 연재는 제목 끝에서 편이 갈리므로 두 줄까지 보인다.
            "mt-0.5 line-clamp-2 text-balance font-semibold text-white leading-snug",
            // 좁은 화면에서는 다음 글의 제목이 잘리지 않게 자리를 내준다. 화면 낭독기는 제목까지 읽는다.
            !isNext && "max-sm:sr-only",
          )}
        >
          {post.title}
        </span>
      </span>
      {isNext && <Icon className="size-5 shrink-0" aria-hidden="true" />}
    </Link>
  );
}

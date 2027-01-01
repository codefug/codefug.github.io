"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import {
  FILTER_FACETS,
  facetLabel,
  matchesFacet,
} from "@/constants/categories";
import { URL_PARAM } from "@/constants/path";
import { useViewMode } from "@/hooks/use-view-mode";
import { replaceSearchParam } from "@/lib/search-param";
import type { FrontMatter } from "@/types/post";
import { Badge } from "../ui/badge";
import PostGallery from "./post-gallery";
import { ViewToggle } from "./view-toggle";

const ALL = "all";

function selectFilter(id: string) {
  replaceSearchParam(URL_PARAM.FILTER, id === ALL ? null : id);
}

/** 정적 HTML은 주소 쿼리를 모르므로 전체 목록을 담아 둔다. */
export function AllPosts({ posts }: { posts: FrontMatter[] }) {
  return (
    <Suspense fallback={<AllPostsView posts={posts} selected={ALL} />}>
      <FilteredPosts posts={posts} />
    </Suspense>
  );
}

function FilteredPosts({ posts }: { posts: FrontMatter[] }) {
  const selected = useSearchParams().get(URL_PARAM.FILTER) ?? ALL;
  return <AllPostsView posts={posts} selected={selected} />;
}

function AllPostsView({
  posts,
  selected,
}: {
  posts: FrontMatter[];
  selected: string;
}) {
  const { viewMode, toggle } = useViewMode("all-posts");

  // 글이 없는 칸은 세우지 않는다. 한 글이 여러 칸에 걸칠 수 있어 칸마다 따로 센다.
  const facets = useMemo(
    () =>
      FILTER_FACETS.map((facet) => ({
        facet,
        total: posts.filter((post) => matchesFacet(facet, post.categories))
          .length,
      })).filter(({ total }) => total > 0),
    [posts],
  );

  // 옛 주소에 남은 없는 분류이면 전체를 보인다.
  const current = facets.find(({ facet }) => facet.id === selected)?.facet;
  const filtered = useMemo(
    () =>
      current
        ? posts.filter((post) => matchesFacet(current, post.categories))
        : posts,
    [posts, current],
  );

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8">
      <header className="mb-6">
        <h1 className="mb-2 font-bold text-2xl md:text-3xl">전체 글</h1>
        <p className="text-muted-foreground">
          지금까지 쓴 모든 글을 최신순으로 모았습니다.
        </p>
      </header>

      <div className="mb-8 flex items-start justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          <FilterChip
            label={"전체"}
            total={posts.length}
            isSelected={!current}
            onSelect={() => selectFilter(ALL)}
          />
          {facets.map(({ facet, total }) => (
            <FilterChip
              key={facet.id}
              label={facetLabel(facet)}
              total={total}
              isSelected={facet === current}
              onSelect={() => selectFilter(facet.id)}
            />
          ))}
        </div>
        <ViewToggle viewMode={viewMode} onToggle={toggle} />
      </div>

      <PostGallery
        postInfoList={filtered}
        viewMode={viewMode}
        moreLabel={"더 보기"}
      />
    </div>
  );
}

function FilterChip({
  label,
  total,
  isSelected,
  onSelect,
}: {
  label: string;
  total: number;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isSelected}
      className="press cursor-pointer"
    >
      <Badge
        className="h-9 pointer-coarse:h-11 rounded-full px-3.5 text-sm"
        variant={isSelected ? "default" : "outline"}
      >
        {label}
        <span className="ml-1.5 font-normal tabular-nums opacity-70">
          {total}
        </span>
      </Badge>
    </button>
  );
}

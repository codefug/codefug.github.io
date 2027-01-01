"use client";

import { useDebouncedValue } from "@mantine/hooks";
import { countBy } from "es-toolkit";
import { SearchX, X } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  type FormEvent,
  type KeyboardEvent,
  Suspense,
  useMemo,
  useRef,
  useState,
} from "react";
import { resolveTagLabel, tagHref } from "@/constants/categories";
import { MEDIA_QUERY } from "@/constants/media-query";
import { PATH, URL_PARAM } from "@/constants/path";
import { createSearchIndex, searchPosts, suggestPosts } from "@/lib/search";
import { replaceSearchParam } from "@/lib/search-param";
import { cn } from "@/lib/utils";
import type { FrontMatter } from "@/types/post";
import { Input } from "../ui/input";
import { SectionHeading } from "../ui/section-heading";
import PostGallery from "./post-gallery";

const TOPIC_COUNT = 8;

/** 치는 동안 제목 후보가 글자마다 바뀌지 않게 잠깐 기다린다. */
const SUGGEST_DELAY_MS = 200;

const suggestionId = (index: number) => `search-suggestion-${index}`;

/** -1은 선택 없음(입력값 그대로 검색). 목록 양 끝을 지나면 -1로 돌아온다. */
function moveActiveIndex(current: number, delta: 1 | -1, size: number): number {
  if (size === 0) return -1;
  // -1을 size 번째 자리로 보고 순환시킨다.
  const slot = current === -1 ? size : current;
  const next = (slot + delta + size + 1) % (size + 1);
  return next === size ? -1 : next;
}

function commitQuery(query: string) {
  replaceSearchParam(URL_PARAM.QUERY, query === "" ? null : query);
}

/** 정적 HTML은 주소 쿼리를 모르므로 빈 검색창을 담아 둔다. */
export default function PostSearch({ posts }: { posts: FrontMatter[] }) {
  return (
    <Suspense fallback={<SearchView posts={posts} query="" />}>
      <SearchByUrl posts={posts} />
    </Suspense>
  );
}

function SearchByUrl({ posts }: { posts: FrontMatter[] }) {
  const query = useSearchParams().get(URL_PARAM.QUERY) ?? "";
  return <SearchView posts={posts} query={query} />;
}

// Base UI의 Autocomplete는 한글을 조합하는 동안 입력값을 알려 주지 않아("ㅋ"에서 멈춘다) 자동완성을 직접 만들었다.
// 타이핑마다 결과가 바뀌면 읽는 중에 화면이 흔들려서, 결과는 엔터로 확정하고 입력 중에는 자동완성만 보여준다.
function SearchView({ posts, query }: { posts: FrontMatter[]; query: string }) {
  const index = useMemo(() => createSearchIndex(posts), [posts]);
  const results = useMemo(() => searchPosts(index, query), [index, query]);

  return (
    <div className="pt-8">
      <h1 className="mb-4 font-bold text-2xl md:text-3xl">글 검색</h1>
      <SearchBox posts={posts} query={query} />
      <SearchResults query={query} results={results} posts={posts} />
    </div>
  );
}

function SearchBox({ posts, query }: { posts: FrontMatter[]; query: string }) {
  const router = useRouter();
  const [draft, setDraft] = useState(query);
  // 헤더의 검색을 누르거나 뒤로 와서 주소가 바뀌면 입력창도 맞춘다.
  const [previousQuery, setPreviousQuery] = useState(query);
  if (query !== previousQuery) {
    setPreviousQuery(query);
    setDraft(query);
  }
  const [isSuggestOpen, setIsSuggestOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  const [debouncedDraft] = useDebouncedValue(draft, SUGGEST_DELAY_MS);
  const suggestions = useMemo(
    () => suggestPosts(posts, debouncedDraft),
    [posts, debouncedDraft],
  );
  const visibleSuggestions = isSuggestOpen ? suggestions : [];

  const closeSuggest = () => {
    setIsSuggestOpen(false);
    setActiveIndex(-1);
  };

  const clear = () => {
    setDraft("");
    commitQuery("");
    closeSuggest();
    inputRef.current?.focus();
  };

  const openPost = (id: string) => router.push(PATH.POST_DETAIL(id));

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    // 한글을 조합하는 중에 누른 키는 글자를 확정하는 데 쓰인다.
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Escape") {
      closeSuggest();
      return;
    }
    if (!visibleSuggestions.length) return;
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;

    event.preventDefault();
    setActiveIndex((current) =>
      moveActiveIndex(
        current,
        event.key === "ArrowDown" ? 1 : -1,
        visibleSuggestions.length,
      ),
    );
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const picked = visibleSuggestions[activeIndex];
    if (picked) {
      openPost(picked.id);
      return;
    }
    commitQuery(draft.trim());
    closeSuggest();
    // 휴대폰에서는 자판이 내려가야 결과가 보인다.
    if (window.matchMedia(MEDIA_QUERY.TOUCH).matches) {
      inputRef.current?.blur();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative mb-6">
      <Input
        ref={inputRef}
        type="search"
        // 휴대폰 자판의 엔터 자리에 "검색"이 보인다.
        enterKeyHint="search"
        // 검색 페이지에 들어온 목적이 입력이라 바로 칠 수 있게 둔다.
        autoFocus={query === ""}
        placeholder="제목, 요약, 카테고리로 찾기"
        aria-label="글 검색"
        value={draft}
        onChange={(event) => {
          setDraft(event.target.value);
          setIsSuggestOpen(true);
          setActiveIndex(-1);
        }}
        onKeyDown={handleKeyDown}
        onBlur={closeSuggest}
        // 브라우저가 그리는 지우기 단추는 작고 모양이 제각각이라 아래에 직접 둔다.
        className="h-12 rounded-xl pr-12 pl-4 md:text-base [&::-webkit-search-cancel-button]:hidden"
        role="combobox"
        aria-expanded={visibleSuggestions.length > 0}
        aria-controls="search-suggestions"
        aria-autocomplete="list"
        aria-activedescendant={
          activeIndex === -1 ? undefined : suggestionId(activeIndex)
        }
      />
      {draft !== "" && (
        <button
          type="button"
          onClick={clear}
          onMouseDown={(event) => event.preventDefault()}
          aria-label="검색어 지우기"
          className="absolute top-0.5 right-0.5 flex size-11 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:text-foreground"
        >
          <X className="size-4.5" aria-hidden="true" />
        </button>
      )}
      {visibleSuggestions.length > 0 && (
        <div
          id="search-suggestions"
          role="listbox"
          aria-label="글 제목 후보"
          className="absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-xl border border-border bg-card p-1 shadow-lg"
        >
          {visibleSuggestions.map((suggestion, i) => (
            // biome-ignore lint/a11y/useKeyWithClickEvents: 키보드로는 입력창에 포커스를 둔 채 방향키와 엔터로 고른다.
            <div
              key={suggestion.id}
              id={suggestionId(i)}
              role="option"
              tabIndex={-1}
              aria-selected={i === activeIndex}
              // 누르는 순간 입력창이 포커스를 잃어 목록이 닫히지 않게 한다.
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => openPost(suggestion.id)}
              // 목록이 가만히 둔 마우스 밑에 떠도 골라지지 않게, 실제로 움직였을 때만 고른다.
              onMouseMove={() => setActiveIndex(i)}
              className={cn(
                "cursor-pointer truncate rounded-lg px-3 py-3 text-sm",
                i === activeIndex && "bg-primary/10 text-primary",
              )}
            >
              {suggestion.title}
            </div>
          ))}
        </div>
      )}
    </form>
  );
}

/** 찾을 말이 떠오르지 않을 때 누를 수 있는 주제. 글이 많은 순서로 보인다. */
function TopicLinks({ posts }: { posts: FrontMatter[] }) {
  const counts = countBy(
    posts.flatMap((post) => post.categories),
    (tag) => tag,
  );
  const tags = Object.keys(counts)
    .sort((a, b) => counts[b] - counts[a])
    .slice(0, TOPIC_COUNT);

  return (
    <nav aria-label="주제로 찾기" className="mt-6 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Link
          key={tag}
          href={tagHref(tag)}
          className="press flex h-10 pointer-coarse:h-11 items-center rounded-full border border-border px-4 text-foreground text-sm hover:border-primary/40 hover:bg-primary/5"
        >
          {resolveTagLabel(tag)}
        </Link>
      ))}
    </nav>
  );
}

function SearchResults({
  query,
  results,
  posts,
}: {
  query: string;
  results: FrontMatter[];
  posts: FrontMatter[];
}) {
  if (query === "") {
    return (
      <div>
        <p className="text-muted-foreground text-sm">
          제목 후보를 고르면 글로 바로 가고, 엔터를 누르면 검색 결과를 보여
          줍니다.
        </p>
        <TopicLinks posts={posts} />
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-20 text-muted-foreground">
        <SearchX className="h-10 w-10 opacity-40" />
        <p className="text-sm">「{query}」에 맞는 글이 없습니다.</p>
        <p className="text-xs">
          짧은 단어나 카테고리 이름으로 다시 찾아보세요.
        </p>
        <TopicLinks posts={posts} />
      </div>
    );
  }

  return (
    <div>
      <SectionHeading className="mb-6">
        {`「${query}」 검색 결과 ${results.length}편`}
      </SectionHeading>
      <div className="mb-4 w-full">
        <PostGallery postInfoList={results} />
      </div>
    </div>
  );
}

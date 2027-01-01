import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { TodayFigure } from "@/components/seasonal/today-figure";
import { PATH } from "@/constants/path";
import { AUTHOR_NAME, AUTHOR_ROLE, GITHUB_URL } from "@/constants/site";

const LINK_CLASS =
  "press inline-flex h-10 items-center gap-1 rounded-lg px-4 font-medium text-sm transition-colors";

export function HeroSection() {
  return (
    <section className="relative flex items-center justify-between gap-8 pt-12 pb-16 md:pt-16 md:pb-16">
      <div>
        <h1 className="font-bold text-4xl leading-tight tracking-tight md:text-5xl">
          {AUTHOR_NAME}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">{AUTHOR_ROLE}</p>
        <p className="mt-5 max-w-xl text-foreground/80 text-lg leading-relaxed">
          진짜 문제를 찾아, 다시 일어나지 않게 만듭니다. 일하며 풀어 낸 문제와
          그때 세운 기준, 개발 밖에서 겪은 일을 글로 남겨 나눕니다.
        </p>
        <div className="mt-7 flex gap-2">
          <Link
            href={PATH.RESUME}
            className={`${LINK_CLASS} bg-primary text-primary-foreground hover:bg-primary/90`}
          >
            이력서 보기
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${LINK_CLASS} bg-muted text-foreground hover:bg-muted/70`}
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
      {/* 좁은 화면에서는 이름 옆 빈자리에 둬 글을 아래로 밀지 않는다. */}
      <TodayFigure className="shrink-0 max-md:absolute max-md:top-6 max-md:right-0 max-md:size-20 md:mr-6 md:size-40 lg:mr-12 lg:size-48" />
    </section>
  );
}

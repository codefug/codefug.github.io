import { ChevronLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { PageTransition } from "@/components/layout/page-transition";
import { createAlternateLinks, defaultOpenGraph } from "@/components/seo/utils";
import { PATH } from "@/constants/path";
import type { PlayItem } from "@/constants/play";
import { cn } from "@/lib/utils";

export function createPlayMetadata({
  name,
  description,
  href,
}: PlayItem): Metadata {
  return {
    title: name,
    description,
    alternates: createAlternateLinks(href),
    openGraph: { ...defaultOpenGraph, title: name, description, url: href },
  };
}

/** 놀이 하나의 틀. 제목과 돌아가는 길을 같은 자리에 둔다. */
export function PlayPage({
  item,
  className,
  children,
}: {
  item: PlayItem;
  className?: string;
  children: ReactNode;
}) {
  return (
    <PageTransition>
      <div
        className={cn("mx-auto w-full max-w-2xl px-4 pt-6 pb-20", className)}
      >
        <Link
          href={PATH.PLAY}
          className="press -ml-2 inline-flex h-11 items-center gap-0.5 rounded-lg px-2 text-muted-foreground text-sm hover:text-foreground"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          Play
        </Link>
        <header className="mt-2 mb-8">
          <h1 className="font-bold text-3xl tracking-tight">{item.name}</h1>
          <p className="mt-2 text-muted-foreground">{item.description}</p>
        </header>
        {children}
      </div>
    </PageTransition>
  );
}

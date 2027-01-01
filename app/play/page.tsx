import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LinkPending } from "@/components/layout/link-pending";
import { PageTransition } from "@/components/layout/page-transition";
import { createAlternateLinks, defaultOpenGraph } from "@/components/seo/utils";
import { IMAGE, IMAGE_SIZE } from "@/constants/image";
import { PATH } from "@/constants/path";
import { PLAY } from "@/constants/play";

const TITLE = "Play";
const DESCRIPTION =
  "글을 읽다가 쉬어 가는 곳입니다. 만들고 싶어서 만든 것들을 모아 둡니다.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: createAlternateLinks(PATH.PLAY),
  openGraph: {
    ...defaultOpenGraph,
    title: TITLE,
    description: DESCRIPTION,
    url: PATH.PLAY,
  },
};

export default function Page() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-5xl px-4 pt-8 pb-20">
        <header className="mb-8">
          <h1 className="font-bold text-3xl tracking-tight">{TITLE}</h1>
          <p className="mt-2 text-muted-foreground">{DESCRIPTION}</p>
        </header>
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {Object.values(PLAY).map(({ name, description, href, image }) => (
            <li key={href}>
              <Link
                href={href}
                className="group press flex h-full items-center gap-4 rounded-3xl bg-muted/70 p-5 hover:bg-muted sm:flex-col sm:items-start sm:p-7"
              >
                <LinkPending />
                <Image
                  src={IMAGE.PLAY(image)}
                  alt=""
                  {...IMAGE_SIZE.FIGURE}
                  loading="eager"
                  className="size-20 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none sm:mb-6 sm:size-28"
                />
                <span>
                  <span className="block font-bold text-lg tracking-tight sm:text-xl">
                    {name}
                  </span>
                  <span className="mt-1 block text-muted-foreground text-sm leading-relaxed">
                    {description}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PageTransition>
  );
}

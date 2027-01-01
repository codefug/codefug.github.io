import { ArrowRight, Mail, UserPlus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import GithubIcon from "@/assets/icons/GithubIcon";
import InstagramIcon from "@/assets/icons/InstagramIcon";
import LinkedInIcon from "@/assets/icons/LinkedInIcon";
import { NameCard } from "@/components/about/name-card";
import { PageTransition } from "@/components/layout/page-transition";
import { StructuredData } from "@/components/seo/structured-data";
import {
  createAlternateLinks,
  createProfilePageStructuredData,
  defaultOpenGraph,
} from "@/components/seo/utils";
import { IMAGE } from "@/constants/image";
import { PATH } from "@/constants/path";
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
} from "@/constants/site";
import { ABOUT } from "@/content/about";

export const metadata: Metadata = {
  title: ABOUT.meta.title,
  description: ABOUT.meta.description,
  alternates: createAlternateLinks(PATH.ABOUT),
  openGraph: {
    ...defaultOpenGraph,
    type: "profile",
    title: ABOUT.meta.title,
    description: ABOUT.meta.description,
    url: PATH.ABOUT,
    images: [IMAGE.PROFILE],
  },
};

export default function Page() {
  return (
    <PageTransition>
      <StructuredData jsonLd={createProfilePageStructuredData(PATH.ABOUT)} />
      <div className="mx-auto grid w-full max-w-5xl gap-x-16 gap-y-12 px-4 pt-12 pb-16 md:grid-cols-[minmax(0,1fr)_20rem] md:pt-20">
        {/* 만난 자리에서 바로 보여 줄 수 있게 좁은 화면에서는 명함이 먼저다. */}
        <div className="md:order-last">
          <div className="md:sticky md:top-24">
            <NameCard />
          </div>
        </div>

        <div>
          <h1 className="font-bold text-3xl leading-tight tracking-tight md:text-4xl">
            {ABOUT.greeting}
          </h1>
          <p className="mt-4 text-foreground/80 text-lg leading-relaxed">
            {ABOUT.lead}
          </p>

          <ul className="mt-7 flex flex-wrap gap-2">
            <ContactLink
              href={LINKEDIN_URL}
              icon={<LinkedInIcon className="size-4" />}
              isPrimary
            >
              LinkedIn
            </ContactLink>
            <ContactLink
              href={GITHUB_URL}
              icon={<GithubIcon className="size-4" fill="currentColor" />}
            >
              GitHub
            </ContactLink>
            <ContactLink
              href={INSTAGRAM_URL}
              icon={<InstagramIcon className="size-4" />}
            >
              Instagram
            </ContactLink>
            <ContactLink
              href={`mailto:${CONTACT_EMAIL}`}
              icon={<Mail className="size-4" aria-hidden="true" />}
            >
              이메일
            </ContactLink>
            <ContactLink
              href={PATH.CONTACT_CARD}
              icon={<UserPlus className="size-4" aria-hidden="true" />}
            >
              연락처에 저장
            </ContactLink>
          </ul>

          <div className="mt-12 space-y-5 text-foreground/80 leading-loose">
            {ABOUT.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <section className="mt-14">
            <h2 className="font-bold text-xl tracking-tight md:text-2xl">
              {ABOUT.topics.title}
            </h2>
            <ul className="mt-3 divide-y divide-border">
              {ABOUT.topics.items.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group press flex items-center justify-between gap-4 py-4 font-medium"
                  >
                    <span className="transition-colors group-hover:text-primary">
                      {label}
                    </span>
                    <ArrowRight
                      className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </PageTransition>
  );
}

function ContactLink({
  href,
  icon,
  isPrimary = false,
  children,
}: {
  href: string;
  icon: ReactNode;
  isPrimary?: boolean;
  children: ReactNode;
}) {
  const isExternal = href.startsWith("https://");
  return (
    <li>
      <a
        href={href}
        {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
        className={`press inline-flex h-10 items-center gap-2 rounded-lg px-4 font-medium text-sm ${
          isPrimary
            ? "bg-primary text-primary-foreground hover:bg-primary/90"
            : "bg-muted text-foreground hover:bg-muted/70"
        }`}
      >
        {icon}
        {children}
      </a>
    </li>
  );
}

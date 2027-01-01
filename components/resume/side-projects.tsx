import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { absoluteUrl } from "@/constants/site";
import { RESUME, type SideProjectItem } from "@/content/resume";
import { cn } from "@/lib/utils";
import { ResumeSectionHeading } from "./resume-section-heading";
import { RichText, UNDERLINE_STRONG } from "./rich-text";

function SideProjectCard({ item }: { item: SideProjectItem }) {
  return (
    <article>
      <div className="flex items-baseline gap-3">
        {item.url ? (
          <Link
            href={absoluteUrl(item.url)}
            className="inline-flex items-center gap-1 font-bold text-[15px] text-primary hover:underline"
          >
            {item.title}
            <ExternalLink size={13} />
          </Link>
        ) : (
          <span className="font-bold text-[15px] text-gray-900 dark:text-white">
            {item.title}
          </span>
        )}
        <span className="text-gray-500 text-xs dark:text-gray-400">
          {item.duration}
        </span>
        {item.github && (
          <a
            href={item.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 text-xs hover:text-primary hover:underline"
          >
            GitHub
          </a>
        )}
      </div>
      <p className="mt-1.5 text-[11px] text-gray-700 leading-[1.45] dark:text-gray-300">
        <RichText>{item.description}</RichText>
      </p>
      <p className="mt-1 text-[11px] text-gray-400 dark:text-gray-500">
        {item.stack.join(", ")}
      </p>
      <ul
        className={cn(
          "mt-2.5 space-y-1.5 border-primary/30 border-l-2 pl-3 text-[11px] text-gray-700 leading-[1.45] dark:text-gray-300",
          UNDERLINE_STRONG,
        )}
      >
        {item.details.map((d, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static content
          <li key={i} className="ml-3.5 list-disc">
            <RichText>{d}</RichText>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function SideProjects() {
  const { title, items } = RESUME.sideProjects;

  // 내세울 것이 없으면 제목만 남은 빈 칸이 되므로 섹션째로 접는다.
  if (items.length === 0) return null;

  return (
    <section className="py-3">
      <ResumeSectionHeading>{title}</ResumeSectionHeading>
      <div className="mt-2 space-y-2.5">
        {items.map((item) => (
          <SideProjectCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}

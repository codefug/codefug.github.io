import { Feed } from "feed";
import { PATH } from "@/constants/path";
import {
  absoluteUrl,
  pageUrl,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
} from "@/constants/site";
import { getFrontMatterList } from "@/lib/posts";

export const dynamic = "force-static";

export function GET() {
  const feed = new Feed({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    link: SITE_URL,
    language: "ko",
    feedLinks: { rss: absoluteUrl(PATH.RSS) },
    generator: false,
  });

  for (const post of getFrontMatterList()) {
    const url = pageUrl(PATH.POST_DETAIL(post.id));
    feed.addItem({
      title: post.title,
      id: url,
      link: url,
      description: post.excerpt,
      date: new Date(post.date),
    });
  }

  return new Response(feed.rss2(), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}

import type { MetadataRoute } from "next";
import { GROUPS_WITH_PAGE, toGroupSlug } from "@/constants/categories";
import { PATH } from "@/constants/path";
import { PLAY } from "@/constants/play";
import { pageUrl } from "@/constants/site";
import { buildSeriesSummaries, getPostsByGroup } from "@/lib/post-grouping";
import { getFrontMatterList } from "@/lib/posts";

const postFrontMatter = getFrontMatterList();
const postSiteMap: MetadataRoute.Sitemap = postFrontMatter.map((post) => {
  return {
    url: pageUrl(PATH.POST_DETAIL(post.id)),
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  };
});

const seriesSiteMap: MetadataRoute.Sitemap = buildSeriesSummaries(
  postFrontMatter,
).map(({ slug, endDate }) => ({
  url: pageUrl(PATH.SERIES_DETAIL(slug)),
  lastModified: new Date(endDate),
  changeFrequency: "monthly",
  priority: 0.8,
}));

// 글이 없는 그룹은 페이지가 만들어지지 않으므로 사이트맵에서도 뺀다.
const groupSiteMap: MetadataRoute.Sitemap = GROUPS_WITH_PAGE.filter(
  (groupId) => getPostsByGroup(postFrontMatter, groupId).length > 0,
).map((groupId) => ({
  url: pageUrl(PATH.GROUP_DETAIL(toGroupSlug(groupId))),
  lastModified: new Date(),
  changeFrequency: "monthly",
  priority: 0.7,
}));

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const basePages: MetadataRoute.Sitemap = [
    {
      url: pageUrl(PATH.HOME),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: pageUrl(PATH.POSTS),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: pageUrl(PATH.SERIES),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: pageUrl(PATH.ABOUT),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...[PATH.PLAY, ...Object.values(PLAY).map(({ href }) => href)].map(
      (path) => ({
        url: pageUrl(path),
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.5,
      }),
    ),
    // 이력서는 링크로만 전달하는 문서라 넣지 않는다. 페이지의 noindex와 짝이다.
    {
      url: pageUrl(PATH.SEARCH),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  return [...postSiteMap, ...seriesSiteMap, ...groupSiteMap, ...basePages];
}

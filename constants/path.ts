import { trimEnd } from "es-toolkit";
import type { Route } from "next";
import type { ConstantMap } from "@/types/constant";

/** 받은 값을 끼운 주소도 app/ 폴더에 있는 모양인지 타입으로 확인한다. */
const route = <Path extends string>(path: Route<Path>) => path as Route;

/**
 * 이 사이트의 모든 주소. app/ 폴더에 없는 주소를 적으면 next.config.ts의 typedRoutes가 타입 오류로 알린다.
 * 다른 파일에 주소를 직접 적는 것은 lint/no-raw-address.grit이 막는다.
 */
export const PATH = {
  HOME: "/",
  POSTS: "/posts",
  POST_DETAIL: (id: string) => route(`/posts/${id}`),
  SERIES: "/series",
  SERIES_DETAIL: (slug: string) => route(`/series/${slug}`),
  CATEGORY_DETAIL: (tag: string) => route(`/categories/${tag}`),
  /** 그룹 이름은 constants/categories.ts의 toGroupSlug로 바꿔 넣는다. */
  GROUP_DETAIL: (slug: string) => route(`/groups/${slug}`),
  /** 아직 옮기지 않은 곳이 쓴다. */
  CATEGORIES: "/categories",
  GROUPS: "/groups",
  PLAY: "/play",
  PLAY_LADDER: "/play/ladder",
  PLAY_ROULETTE: "/play/roulette",
  PLAY_MARBLES: "/play/marbles",
  PLAY_FORTUNE_COOKIE: "/play/fortune-cookie",
  ABOUT: "/about",
  RESUME: "/resume",
  SEARCH: "/search",
  RSS: "/rss.xml",
  CONTACT_CARD: "/contact.vcf",
} as const satisfies ConstantMap<Route>;

/** 주소의 ? 뒤에 쓰는 이름. 한 주소에 함께 붙을 수 있어 서로 겹치지 않아야 한다. */
export const URL_PARAM = {
  /** 검색어. 결과에서 글을 열었다가 뒤로 와도 검색 결과가 남는다. */
  QUERY: "q",
  /** 전체 글에서 고른 분류. 글을 읽고 돌아와도 남고, 그 상태로 공유할 수 있다. */
  FILTER: "filter",
  /** 미리 볼 날. ?today=12-25 또는 ?today=2027-02-07. */
  TODAY: "today",
} as const satisfies ConstantMap<string>;

/** 주소의 # 뒤에 쓰는 이름. 본문 제목의 id와 사다리의 내용(lib/ladder.ts)도 같은 자리에 온다. */
export const URL_HASH = {
  /** 본문으로 건너뛰기. */
  MAIN_CONTENT: "main-content",
  /** /about/#qr로 열면 큰 QR이 바로 뜬다. 설치한 앱의 바로가기(app/manifest.ts)가 쓴다. */
  QR: "qr",
} as const satisfies ConstantMap<string>;

/** trailingSlash 설정 탓에 usePathname()은 끝에 /를 달고 온다. 직접 견주지 말고 이 함수를 쓴다. */
export function isSamePath(pathname: string, path: Route): boolean {
  return trimEnd(pathname, "/") === trimEnd(path, "/");
}

/** 글 목록(/posts/)이 아닌 글 본문(/posts/<id>/)인지. */
export function isPostPath(pathname: string): boolean {
  return (
    pathname.startsWith(`${PATH.POSTS}/`) && !isSamePath(pathname, PATH.POSTS)
  );
}

/** 인쇄가 주 용도인 이력서. 헤더, 푸터, 사이드바를 숨기고 밝은 화면으로 고정한다. */
export function isPrintPath(pathname: string): boolean {
  return isSamePath(pathname, PATH.RESUME);
}

/** 사이드바와 그 토글 버튼을 함께 숨긴다. */
export const isSidebarOffPath = isPrintPath;

/** 헤더와 푸터를 숨긴다. */
export const isChromeLessPath = isPrintPath;

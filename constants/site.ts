import type { Route } from "next";

type AbsoluteUrl = `${string}://${string}`;

/** 도메인의 단일 원천. 환경변수는 커스텀 도메인이나 시험 배포 주소로 덮어쓸 때만 준다. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ??
  "https://codefug.github.io") as AbsoluteUrl;

export const SITE_TITLE = "이승현 블로그";

export const SITE_DESCRIPTION =
  "진짜 문제를 찾아, 다시 일어나지 않게 만드는 개발자 이승현의 블로그입니다. 일하며 풀어 낸 문제와 개발 밖에서 겪은 일을 적습니다.";

export const SITE_KEYWORDS = [
  "개발",
  "프로그래밍",
  "React",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "블로그",
];

export const AUTHOR_NAME = "이승현";

/** 흔한 이름이라 검색에서 다른 사람과 구별할 때 이름 옆에 붙인다. */
export const AUTHOR_HANDLE = "codefug";

/** 이름 옆에 붙는 소개. 하는 일을 프론트엔드로 한정하지 않는다. 이력서의 직함은 content/resume.ts에 따로 있다. */
export const AUTHOR_ROLE = "개발자";

export const CONTACT_EMAIL = "leeseounghyun9917@gmail.com";

export const GITHUB_URL = "https://github.com/codefug";

export const LINKEDIN_URL =
  "https://www.linkedin.com/in/lee-seung-hyun-568565269/";

export const INSTAGRAM_URL = "https://www.instagram.com/happy_fug/";

const AUTHOR_GIVEN_NAME_EN = "Seounghyun";

export const AUTHOR_NAME_EN = `Lee ${AUTHOR_GIVEN_NAME_EN}`;

/** 화면에 보이는 주소. 프로토콜은 표시 폭만 차지하므로 뗀다. */
export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, "");
}

/** 이력서는 PDF로 인쇄돼 도메인 밖에서 열리므로 상대 경로로 두면 링크가 죽는다. */
export function absoluteUrl(path: Route): AbsoluteUrl {
  return `${SITE_URL}${path}`;
}

/** 사이트 밖에 알리는 페이지 주소(사이트맵, RSS). trailingSlash 설정이라 실제 주소는 `/`로 끝난다. */
export function pageUrl(path: Route): AbsoluteUrl {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}/`;
}

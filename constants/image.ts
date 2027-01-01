import type { ConstantMap } from "@/types/constant";

// scripts/의 Node 스크립트도 이 파일을 읽는다. 값을 가져오는 import를 더하지 않는다(Node는 @/ 주소를 모른다).

type ImagePath = `/${string}`;

/** public 아래 그림의 주소. */
export const IMAGE = {
  PROFILE: "/images/me.jpg",
  RESUME_PHOTO: "/images/profile/image.webp",
  /** 글마다 그려 두는 커버. */
  POST_COVER: (postId: string) => `/images/${postId}/cover.svg`,
  /** 공유 미리보기. `pnpm build`가 scripts/og-images.mjs로 공개 글마다 만든다. */
  POST_OG: (postId: string) => `/og/${postId}.jpg`,
  /** 날마다 바뀌는 3D 그림. 이름은 constants/seasons.ts에 있다. */
  SEASONAL: (name: string) => `/images/seasonal/${name}.webp`,
  /** 화면에 떨어지는 작은 그림. */
  FALLING: (name: string) => `/images/seasonal/falling/${name}.webp`,
  PLAY: (name: string) => `/images/play/${name}.webp`,
  /** 홈 화면에 설치할 때 쓰는 아이콘. 원본은 assets/icons/app-icon.svg다. 아이폰은 app/apple-icon.png를 쓴다. */
  APP_ICON: (name: "icon-192" | "icon-512" | "maskable-512") =>
    `/images/app-icon/${name}.png`,
  /** 404와 오류 화면의 장면. */
  STATUS: (name: "not-found" | "error") => `/images/status/${name}.svg`,
} as const satisfies ConstantMap<ImagePath>;

type ImageSize = Readonly<{ width: number; height: number }>;

/** 여러 곳이 함께 쓰는 원본 크기(px). 화면에 보이는 크기는 쓰는 곳에서 정한다. */
export const IMAGE_SIZE = {
  /** 글 커버와 상태 화면의 장면. */
  SCENE: { width: 400, height: 260 },
  /** 계절 그림과 놀이 그림. */
  FIGURE: { width: 256, height: 256 },
  POST_OG: { width: 1200, height: 630 },
  PROFILE: { width: 460, height: 460 },
} as const satisfies ConstantMap<ImageSize>;

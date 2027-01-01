"use client";

import { createStrictContext } from "@/lib/create-strict-context";

/**
 * 글이 있는 태그. 글 폴더를 읽어야 알 수 있어 서버(app/layout.tsx)가 넣어 주고,
 * 헤더와 모바일 메뉴가 props를 거치지 않고 바로 꺼내 쓴다.
 */
export const [UsedTagsProvider, useUsedTags] =
  createStrictContext<string[]>("UsedTags");

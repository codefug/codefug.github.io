"use client";

import { useLinkStatus } from "next/link";
import { LoadingBar } from "../ui/loading-bar";

/** 느린 회선에서 누른 링크의 페이지를 기다리는 중임을 알린다. 대부분은 미리 받아 둬서 바로 넘어간다. Link 안에 둔다. */
export function LinkPending() {
  const { pending } = useLinkStatus();
  return pending ? <LoadingBar label="페이지를 불러오는 중입니다" /> : null;
}

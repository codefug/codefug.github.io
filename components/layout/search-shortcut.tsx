"use client";

import { useHotkeys } from "@mantine/hooks";
import { useRouter } from "next/navigation";
import { PATH } from "@/constants/path";

/** 어느 화면에서든 ⌘K(Ctrl+K)로 검색에 간다. 검색 화면에서는 입력창으로 돌아간다. */
export function SearchShortcut() {
  const router = useRouter();

  const goToSearch = () => {
    const input = document.querySelector<HTMLInputElement>(
      'main input[type="search"]',
    );
    if (input) input.select();
    else router.push(PATH.SEARCH);
  };
  // 글자가 아니라 자판의 자리로 본다. 한글로 두고 누르면 글자가 k로 오지 않는 환경이 있다.
  useHotkeys([["mod+K", goToSearch, { usePhysicalKeys: true }]], [], true);

  return null;
}

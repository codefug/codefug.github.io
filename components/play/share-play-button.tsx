"use client";

import { Link2 } from "lucide-react";
import { shareLink } from "@/lib/share-link";
import { PlayButton } from "./play-button";

/** 지금 주소를 보낸다. */
export function SharePlayButton({
  title,
  label = "링크 보내기",
  hash,
}: {
  title: string;
  label?: string;
  /** 주소의 # 뒤에 담을 것. 없으면 지금 주소를 그대로 보낸다. */
  hash?: string;
}) {
  return (
    <PlayButton
      variant="secondary"
      onClick={() => {
        const url = new URL(window.location.href);
        if (hash !== undefined) url.hash = hash;
        shareLink({ title, url: url.href });
      }}
    >
      <Link2 className="size-4.5" aria-hidden="true" />
      {label}
    </PlayButton>
  );
}

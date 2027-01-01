"use client";

import { Link2 } from "lucide-react";
import { shareLink } from "@/lib/share-link";

export function ShareButton({ title }: { title: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        // 목차를 누르며 붙은 #제목은 빼고 글 처음부터 읽게 한다.
        const { origin, pathname } = window.location;
        shareLink({ title, url: origin + pathname });
      }}
      className="press -my-3 -mr-2 ml-auto flex h-11 cursor-pointer items-center gap-1.5 rounded-md px-2 hover:bg-accent hover:text-foreground print:hidden"
    >
      <Link2 className="h-4 w-4" aria-hidden="true" />
      공유
    </button>
  );
}

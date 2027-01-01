"use client";

import mermaid from "mermaid";
import { useTheme } from "next-themes";
import { type CSSProperties, useEffect, useState } from "react";
import { LazyOverlayModal, preloadOverlayModal } from "./lazy-overlay-modal";

/** mermaid가 만든 SVG의 원래 폭(px). */
function readDiagramWidth(svg: string): number {
  return Number(svg.match(/viewBox="[\d.-]+ [\d.-]+ ([\d.]+)/)?.[1] ?? 0);
}

/** 화면에 도식이 여럿이라 저마다 다른 이름이 필요하다. */
let nextId = 0;

export default function Mermaid({ children }: { children: string }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [svg, setSvg] = useState("");
  const [error, setError] = useState<unknown>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    let isStale = false;

    mermaid.initialize({
      startOnLoad: false,
      theme: resolvedTheme === "dark" ? "dark" : "default",
      // 라벨의 <br/> 줄바꿈에 loose가 필요하다. 입력이 저장소 안의 MDX뿐이라 감수한다.
      securityLevel: "loose",
      fontFamily: "inherit",
    });

    // 글자 폭을 재서 상자 크기를 정하므로, 글꼴이 오기 전에 그리면 글자가 상자를 넘친다.
    document.fonts.ready
      .then(() => mermaid.render(`mermaid-${nextId++}`, children.trim()))
      .then((result) => !isStale && setSvg(result.svg))
      .catch((reason) => !isStale && setError(reason));

    return () => {
      isStale = true;
    };
  }, [children, resolvedTheme]);

  // 받지 못했을 때와 같은 자리에서 다룬다(mermaid-lazy.tsx).
  if (error) throw error;

  const diagramWidth = readDiagramWidth(svg);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        // 도식이 그려지기 전에 누르면 빈 창이 열린다.
        disabled={!svg}
        {...preloadOverlayModal}
        className="justify-center-safe flex w-full cursor-pointer overflow-x-auto rounded-xl p-4 transition-colors hover:bg-muted [&_svg]:min-w-[calc(var(--diagram-width)*var(--diagram-min-scale))]"
        // --diagram-min-scale은 자리를 잡아 두는 mermaid-lazy.tsx가 정한다.
        style={{ "--diagram-width": `${diagramWidth}px` } as CSSProperties}
        aria-label="도식 크게 보기"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: mermaid가 생성한 SVG
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      {isModalOpen && (
        <LazyOverlayModal
          onClose={() => setIsModalOpen(false)}
          className="bg-background p-6"
        >
          <div
            className="justify-center-safe flex max-h-[80vh] [&_svg]:min-w-(--diagram-width)"
            style={{ "--diagram-width": `${diagramWidth}px` } as CSSProperties}
            // biome-ignore lint/security/noDangerouslySetInnerHtml: mermaid가 생성한 SVG
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        </LazyOverlayModal>
      )}
    </>
  );
}

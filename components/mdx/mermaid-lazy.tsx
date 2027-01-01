"use client";

import { useIntersection } from "@mantine/hooks";
import dynamic from "next/dynamic";
import { catchError } from "next/error";
import { type CSSProperties, useState } from "react";
import { cn } from "@/lib/utils";

// mdx-components.tsx는 클라이언트 파일이 아니라 dynamic()을 못 쓰므로 무거운 mermaid를 여기서 지연 로드한다.
const Mermaid = dynamic(() => import("./mermaid"));

/** 도식을 받거나 그리지 못하면 적어 둔 내용을 그대로 보인다. 잡지 않으면 글 전체가 오류 화면으로 바뀐다. */
const DiagramBoundary = catchError(({ code }: { code: string }) => (
  <div className="w-full p-4 text-sm">
    <p className="m-0! mb-2! text-muted-foreground">
      그림을 불러오지 못해 내용을 글자로 보여 드립니다.
    </p>
    <pre className="m-0! overflow-x-auto">{code.trim()}</pre>
  </div>
));

/** 화면 한두 개 앞에서 미리 준비한다. 라이브러리가 커서, 도식까지 내려가지 않는 독자에게는 받게 하지 않는다. */
const PRELOAD_MARGIN = "1500px 0px";

/**
 * 도식을 원래 크기의 이 비율보다 작게 줄이지 않는다. 라벨이 16px이라 약 11px에서 멈춘다.
 * 더 좁은 화면에서는 가로로 밀어 본다. 자리의 높이와 그린 도식(mermaid.tsx)이 함께 쓴다.
 */
const MIN_SCALE = 0.68;

/** 그려 보기 전에는 높이를 모르는 도식에 작게 잡아 두는 값(px). */
const FLOWCHART_HEIGHT = 160;
/** mermaid가 시퀀스를 그릴 때 차지하는 높이(px). actors는 위아래의 이름 상자다. */
const SEQUENCE_HEIGHT = { actors: 180, message: 38, note: 42 };

/** 도식이 그려지면서 아래 글이 밀리지 않게 잡아 둘 높이(px). */
function estimateHeight(code: string): number {
  const lines = code.trim().split("\n");
  if (!lines[0].startsWith("sequenceDiagram")) return FLOWCHART_HEIGHT;
  const messages = lines.filter((line) => /-(>>|x)/.test(line)).length;
  const notes = lines.filter((line) => /^\s*Note /.test(line)).length;
  return (
    SEQUENCE_HEIGHT.actors +
    messages * SEQUENCE_HEIGHT.message +
    notes * SEQUENCE_HEIGHT.note
  );
}

export default function MermaidWhenNear({ children }: { children: string }) {
  const { ref, entry } = useIntersection({ rootMargin: PRELOAD_MARGIN });
  // 한번 그린 도식은 멀어져도 지우지 않는다.
  const [hasComeNear, setHasComeNear] = useState(false);
  if (entry?.isIntersecting && !hasComeNear) setHasComeNear(true);

  return (
    <div
      ref={ref}
      // 좁은 화면에서는 도식을 MIN_SCALE까지 줄여 그린다. 2rem은 안쪽 여백이다.
      className={cn(
        "my-8 flex min-h-[calc(var(--diagram-height)*var(--diagram-min-scale)+2rem)] items-center rounded-xl bg-muted/40 sm:min-h-[calc(var(--diagram-height)+2rem)]",
        // 받아서 그리는 동안 빈 상자가 천천히 깜빡여 올 것이 있음을 알린다.
        hasComeNear && "motion-safe:not-has-[svg,pre]:animate-pulse",
      )}
      style={
        {
          "--diagram-height": `${estimateHeight(children)}px`,
          "--diagram-min-scale": MIN_SCALE,
        } as CSSProperties
      }
    >
      {hasComeNear && (
        <DiagramBoundary code={children}>
          <Mermaid>{children}</Mermaid>
        </DiagramBoundary>
      )}
    </div>
  );
}

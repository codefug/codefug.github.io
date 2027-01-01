import type { MDXModule } from "mdx/types";
import type { ComponentProps } from "react";
import MdxImage from "@/components/mdx/mdx-image";
import { getFirstImageSrc } from "@/lib/posts";

type Props = {
  postId: string;
};

// 번들러가 템플릿 리터럴의 정적 부분으로 후보 모듈을 미리 찾아두므로(context module) 매핑 파일 없이도 정적 익스포트에서 동작한다.
export async function PostContent({ postId }: Props) {
  let mdxModule: MDXModule;
  try {
    mdxModule = await import(`@/markdown/${postId}/ko/content.mdx`);
  } catch {
    return null;
  }

  const Content = mdxModule.default;
  // 첫 이미지는 화면에 처음부터 보일 수 있어 미루지 않는다. 미루면 가장 큰 그림이 늦게 뜬다.
  const firstImageSrc = getFirstImageSrc(postId);
  const img = (props: ComponentProps<"img">) => (
    <MdxImage
      {...props}
      loading={props.src === firstImageSrc ? "eager" : "lazy"}
    />
  );
  return <Content components={{ img }} />;
}

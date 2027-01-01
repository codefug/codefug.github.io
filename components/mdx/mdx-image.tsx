import { join } from "node:path";
import type { ComponentProps } from "react";
import sharp from "sharp";
import { parseAlt } from "@/lib/image-alt";
import ImageOverlay from "./image-overlay";
import { MotionVideo } from "./motion-video";

const PUBLIC_DIR = join(process.cwd(), "public");

/**
 * 빌드할 때 본문 이미지의 크기를 읽어 넘긴다.
 * 크기를 모르면 이미지가 도착할 때마다 아래 글이 밀려, 읽던 줄을 놓친다.
 */
export default async function MdxImage({
  src,
  alt,
  className,
  loading = "lazy",
}: ComponentProps<"img">) {
  if (typeof src !== "string") return null;

  // ![설명](x.mp4)는 영상이다. 같은 이름의 webp가 재생하기 전에 보이는 그림이고, 크기도 거기서 읽는다.
  if (src.endsWith(".mp4")) {
    const poster = src.replace(/\.mp4$/, ".webp");
    const { width, height } = await sharp(join(PUBLIC_DIR, poster)).metadata();
    const { label, width: shownWidth = width } = parseAlt(alt);
    return (
      <MotionVideo
        src={src}
        poster={poster}
        label={label}
        width={shownWidth}
        height={Math.round((shownWidth * height) / width)}
        className={className}
      />
    );
  }

  // 바깥 주소(뱃지)는 파일이 없다.
  const size = src.startsWith("/")
    ? await sharp(join(PUBLIC_DIR, decodeURIComponent(src))).metadata()
    : undefined;

  return (
    <ImageOverlay
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      width={size?.width}
      height={size?.height}
    />
  );
}

// 글과 그림이 CLAUDE.md의 규칙을 지키는지 본다. biome이 읽지 못하는 mdx와 이미지를 맡는다.
// `pnpm lint`와 `pnpm lint:check`가 부른다. 어긴 것이 있으면 모두 적고 실패한다.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import grayMatter from "@11ty/gray-matter";
import sharp from "sharp";
import { IMAGE, IMAGE_SIZE } from "../constants/image.ts";

const ROOT = process.cwd();
const PUBLIC = join(ROOT, "public");
const MAX_WIDTH = 1600;
/** 짧은 화면 녹화면 넉넉하다. 넘으면 길이나 크기를 줄인다. */
const MAX_VIDEO_BYTES = 1024 * 1024;
/** 규칙을 정하기 전에 올린 그림. 새 글은 넣지 않는다. */
const OLD_IMAGE_DIRS = ["/images/2023-12-01/", "/images/2026-01-29/"];
const COVER_VIEW_BOX = `viewBox="0 0 ${IMAGE_SIZE.SCENE.width} ${IMAGE_SIZE.SCENE.height}"`;
const COVER_COLORS = new Set(
  "#1e1b4b #4f46e5 #6366f1 #818cf8 #a5b4fc #c7d2fe #e0e7ff #eef2ff #fff #ffffff #e5e7eb #d1d5db".split(
    " ",
  ),
);

const problems = [];
const read = (path) => readFileSync(join(ROOT, path), "utf8");

const posts = readdirSync(join(ROOT, "markdown"))
  .filter((id) => existsSync(join(ROOT, "markdown", id, "ko/frontmatter.mdx")))
  .map((id) => ({
    id,
    isHidden:
      grayMatter(read(`markdown/${id}/ko/frontmatter.mdx`)).data.hidden ===
      true,
  }));
const publicIds = new Set(
  posts.filter(({ isHidden }) => !isHidden).map(({ id }) => id),
);

/** 정적 익스포트라 원본이 그대로 내려간다. */
async function checkImage(file, src) {
  if (OLD_IMAGE_DIRS.some((dir) => src.startsWith(dir))) return;
  const path = join(PUBLIC, decodeURIComponent(src));
  if (!existsSync(path)) {
    problems.push(`${file}: 그림이 없다. ${src}`);
    return;
  }
  if (path.endsWith(".mp4")) {
    if (statSync(path).size > MAX_VIDEO_BYTES) {
      problems.push(
        `${file}: 영상이 ${MAX_VIDEO_BYTES / 1024}KB를 넘는다. ${src}`,
      );
    }
    // 재생하기 전에 보이는 그림. 본문 이미지와 같은 규칙을 지킨다.
    await checkImage(file, src.replace(/\.mp4$/, ".webp"));
    return;
  }
  const { format, width } = await sharp(path).metadata();
  if (format === "svg") return;
  if (format !== "webp") problems.push(`${file}: webp가 아니다. ${src}`);
  if (width > MAX_WIDTH) {
    problems.push(`${file}: 가로 ${width}px이다(최대 ${MAX_WIDTH}). ${src}`);
  }
}

for (const { id } of posts) {
  const file = `markdown/${id}/ko/content.mdx`;
  if (!existsSync(join(ROOT, file))) continue;
  const sources = read(file).matchAll(/!\[[^\]]*\]\((\/[^)\s]+)/g);
  await Promise.all(Array.from(sources, ([, src]) => checkImage(file, src)));

  const cover = `public${IMAGE.POST_COVER(id)}`;
  if (!existsSync(join(ROOT, cover))) continue;
  const svg = read(cover);
  if (!svg.includes(COVER_VIEW_BOX)) {
    problems.push(`${cover}: ${COVER_VIEW_BOX}가 아니다.`);
  }
  const colors = new Set(svg.toLowerCase().match(/#[0-9a-f]{3,8}\b/g));
  for (const color of colors.difference(COVER_COLORS)) {
    problems.push(`${cover}: 정해진 색이 아니다. ${color}`);
  }
}

/** 숨기거나 지운 글로 가는 링크는 404가 된다. */
for (const dir of ["markdown", "content", "components"]) {
  for (const name of readdirSync(join(ROOT, dir), { recursive: true })) {
    if (!/\.(tsx?|mdx)$/.test(name)) continue;
    const file = join(dir, name);
    for (const [, id] of read(file).matchAll(
      /(?:\/posts\/|POST_DETAIL\(")(\d[\w-]*)/g,
    )) {
      if (!publicIds.has(id)) {
        problems.push(`${file}: 없는 글로 가는 링크다. /posts/${id}`);
      }
    }
  }
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`content: 글 ${posts.length}개 확인`);

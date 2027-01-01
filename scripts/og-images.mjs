// 공개 글마다 공유 미리보기(OG) 이미지를 만든다. `pnpm build`가 next build 전에 부른다.
// 원본은 글의 썸네일과 같다: frontmatter `cover`(사진)가 있으면 그것, 없으면 public/images/<id>/cover.svg.
// 결과는 public/og/<id>.jpg (1200x630)이며 커밋하지 않는다(.gitignore).
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { join } from "node:path";
import grayMatter from "@11ty/gray-matter";
import sharp from "sharp";
import { IMAGE, IMAGE_SIZE } from "../constants/image.ts";

const ROOT = process.cwd();
const POSTS = join(ROOT, "markdown");
const PUBLIC = join(ROOT, "public");
const OUT = join(PUBLIC, "og");
const { width: WIDTH, height: HEIGHT } = IMAGE_SIZE.POST_OG;
/** 커버 그림의 높이(px). 위아래로 여백이 조금 남는다. */
const ART_HEIGHT = 560;
// 썸네일 바탕색(primary 계열 가장 옅은 색)과 같게 둔다.
const BACKGROUND = "#eef2ff";

function readFrontMatter(id) {
  const file = join(POSTS, id, "ko", "frontmatter.mdx");
  if (!existsSync(file)) return undefined;
  const { hidden, cover, header } = grayMatter(readFileSync(file, "utf8")).data;
  return { hidden, cover, teaser: header?.teaser };
}

/** 사진 커버 글은 커버와 (로고가 아닌) teaser 중 큰 사진을 쓴다. 목록용 커버는 작게 만든 경우가 있다. */
async function pickPhoto({ cover, teaser }) {
  const candidates = [
    cover,
    teaser?.startsWith("/images/logos/") ? undefined : teaser,
  ]
    .filter(Boolean)
    .map((src) => join(ROOT, "public", decodeURIComponent(src)));
  const sized = await Promise.all(
    candidates.map(async (file) => ({
      file,
      ...(await sharp(file).metadata()),
    })),
  );
  return sized.sort((a, b) => b.width - a.width)[0];
}

async function render(id, fm) {
  const out = join(PUBLIC, IMAGE.POST_OG(id));
  if (fm.cover) {
    const photo = await pickPhoto(fm);
    const ratio = photo.width / photo.height;
    // 가로로 긴 사진은 가운데를 자르고, 정사각형에 가까우면 자르지 않고 가장자리 색으로 양옆을 채운다.
    const wide = ratio >= 1.3;
    // stats()는 자르기 전 원본을 재므로, 자른 것을 먼저 받아서 잰다.
    const corner = await sharp(photo.file)
      .extract({ left: 0, top: 0, width: 8, height: 8 })
      .toBuffer();
    const { dominant } = await sharp(corner).stats();
    await sharp(photo.file)
      .resize(WIDTH, HEIGHT, {
        fit: wide ? "cover" : "contain",
        background: dominant,
      })
      .flatten({ background: dominant })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(out);
    return;
  }
  // 그림을 ART_HEIGHT에 맞춰 키우고 가운데에 놓는다.
  const svg = readFileSync(join(PUBLIC, IMAGE.POST_COVER(id)));
  const art = await sharp(svg, {
    density: 72 * (ART_HEIGHT / IMAGE_SIZE.SCENE.height),
  })
    .resize({ height: ART_HEIGHT })
    .png()
    .toBuffer();
  await sharp({
    create: {
      width: WIDTH,
      height: HEIGHT,
      channels: 3,
      background: BACKGROUND,
    },
  })
    .composite([{ input: art, gravity: "center" }])
    .jpeg({ quality: 90, chromaSubsampling: "4:4:4", mozjpeg: true })
    .toFile(out);
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const ids = readdirSync(POSTS).filter((id) => {
  const fm = readFrontMatter(id);
  return fm && !fm.hidden;
});
await Promise.all(ids.map((id) => render(id, readFrontMatter(id))));
console.log(`og: ${ids.length}개 생성`);

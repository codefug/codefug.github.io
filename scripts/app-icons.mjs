// 사이트 아이콘과 기본 공유 그림을 assets/icons/app-icon.svg 하나에서 뽑는다.
// 원본을 고쳤을 때만 `node scripts/app-icons.mjs`로 돌리고 결과를 커밋한다.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import sharp from "sharp";
import { IMAGE, IMAGE_SIZE } from "../constants/image.ts";

const ROOT = process.cwd();
const SOURCE = readFileSync(join(ROOT, "assets/icons/app-icon.svg"), "utf8");
const BACKGROUND = SOURCE.match(/<rect[^>]*fill="([^"]+)"/)[1];
/** 스스로 모서리를 깎지 않는 곳(브라우저 탭, PC 바탕 화면)에 쓰는 둥근 정도. 512 기준. */
const ROUNDED = SOURCE.replace("<rect ", '<rect rx="112" ');
/** 탭에서는 16px로 보이므로 글자를 키워 획이 2px가 되게 한다. */
const TAB = ROUNDED.replace(
  '<g id="mark"',
  '<g id="mark" transform="translate(256 256) scale(1.3) translate(-256 -256)"',
);
const TAB_SIZES = [16, 32, 48];

function draw(svg, size) {
  return sharp(Buffer.from(svg), { density: 144 }).resize(size, size);
}

async function save(path, image) {
  const file = join(ROOT, path);
  mkdirSync(dirname(file), { recursive: true });
  await image.png({ compressionLevel: 9 }).toFile(file);
}

/** sharp는 ico를 쓰지 못한다. ico는 크기별 PNG 앞에 목록(머리 6바이트, 그림마다 16바이트)을 붙인 파일이다. */
async function saveIco(path, svg, sizes) {
  const images = await Promise.all(
    sizes.map((size) => draw(svg, size).png().toBuffer()),
  );
  const header = Buffer.alloc(6 + 16 * sizes.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);
  let offset = header.length;
  images.forEach((image, index) => {
    const entry = 6 + 16 * index;
    header.writeUInt8(sizes[index], entry);
    header.writeUInt8(sizes[index], entry + 1);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(image.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += image.length;
  });
  writeFileSync(join(ROOT, path), Buffer.concat([header, ...images]));
}

/** 커버가 없는 페이지(홈, 소개)의 공유 그림. */
async function shareImage() {
  const { width, height } = IMAGE_SIZE.POST_OG;
  return sharp({
    create: { width, height, channels: 3, background: BACKGROUND },
  }).composite([{ input: await draw(SOURCE, height).png().toBuffer() }]);
}

await Promise.all([
  saveIco("app/icon.ico", TAB, TAB_SIZES),
  // 아이폰은 투명한 곳을 검게 칠하고 모서리를 직접 깎는다.
  save("app/apple-icon.png", draw(SOURCE, 180).flatten()),
  save(`public${IMAGE.APP_ICON("icon-192")}`, draw(ROUNDED, 192)),
  save(`public${IMAGE.APP_ICON("icon-512")}`, draw(ROUNDED, 512)),
  save(`public${IMAGE.APP_ICON("maskable-512")}`, draw(SOURCE, 512).flatten()),
  save("app/opengraph-image.png", await shareImage()),
  save("app/twitter-image.png", await shareImage()),
]);

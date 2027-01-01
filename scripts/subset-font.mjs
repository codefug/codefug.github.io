// 본문 폰트에서 이 사이트가 실제로 쓰는 글자만 남긴다. `pnpm dev`와 `pnpm build`가 next보다 먼저 부른다.
// 원본(2MB)을 그대로 내려받으면 느린 모바일에서 글을 한참 읽은 뒤에야 폰트가 바뀐다.
// unicode-range로 쪼갠 배포본은 로딩 중 글자마다 굵기가 갈려 보여서 쓰지 않는다. 파일은 하나로 유지한다.
// 결과는 assets/fonts/ 아래에 두며 커밋하지 않는다(.gitignore).
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import subsetFont from "subset-font";

const ROOT = process.cwd();
const SOURCE = join(
  ROOT,
  "node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
);
const OUT_DIR = join(ROOT, "assets", "fonts");
/** 화면에 나올 수 있는 글자가 적힌 곳. 문구를 두는 폴더를 새로 만들면 여기에도 넣는다. */
const TEXT_DIRS = [
  "app",
  "components",
  "constants",
  "content",
  "lib",
  "markdown",
];
/** 글에 아직 없어도 검색창 같은 곳에 바로 칠 수 있는 영문, 숫자, 기호. */
const ASCII = String.fromCharCode(
  ...Array.from({ length: 0x7f - 0x20 }, (_, i) => i + 0x20),
);

/** 주석에만 나오는 글자는 화면에 보이지 않는다. 주소의 `//`는 앞에 빈칸이 없어 남는다. */
const removeComments = (code) =>
  code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/.*/gm, "");

function readTexts(dir) {
  return readdirSync(join(ROOT, dir), { recursive: true })
    .filter((file) => /\.(tsx?|mdx)$/.test(file))
    .map((file) => {
      const text = readFileSync(join(ROOT, dir, file), "utf8");
      return file.endsWith(".mdx") ? text : removeComments(text);
    });
}

const characters = [
  ...new Set(TEXT_DIRS.flatMap(readTexts).join("") + ASCII),
].join("");

const subset = await subsetFont(readFileSync(SOURCE), characters, {
  targetFormat: "woff2",
  // 화면에서 쓰는 굵기(font-normal ~ font-extrabold)만 남긴다.
  variationAxes: { wght: { min: 400, max: 800, default: 400 } },
});

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "PretendardVariable.subset.woff2"), subset);
console.log(
  `font: ${[...characters].length}자, ${Math.round(subset.length / 1024)}KB`,
);

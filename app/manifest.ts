import type { MetadataRoute } from "next";
import { IMAGE } from "@/constants/image";
import { PATH, URL_HASH } from "@/constants/path";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/constants/site";

export const dynamic = "force-static";

// app/globals.css의 --color-brand와 같은 색. 이 파일은 JSON이 되므로 CSS 변수를 쓸 수 없다.
const BRAND_COLOR = "#4f46e5";

/**
 * 홈 화면에 설치할 때 브라우저가 읽는 파일(/manifest.webmanifest).
 * 오프라인 저장(서비스 워커)은 두지 않는다. 설치에는 필요 없고, 저장해 둔 옛 글이 계속 보일 수 있다.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    // 적지 않으면 start_url이 앱을 구별하는 이름이 된다. 첫 화면을 바꿔도 이미 설치한 앱이 새 앱으로 갈라지지 않게 한다.
    id: PATH.HOME,
    name: SITE_TITLE,
    short_name: SITE_TITLE,
    description: SITE_DESCRIPTION,
    lang: "ko",
    // 만난 자리에서 아이콘을 누르면 명함과 QR이 바로 보인다.
    start_url: `${PATH.ABOUT}/`,
    // 적지 않으면 start_url의 폴더(/about/)로 정해져, 글을 여는 순간 앱을 벗어난 것으로 보고 주소창이 나온다.
    scope: PATH.HOME,
    display: "standalone",
    // 여는 동안의 화면. 색을 하나만 적을 수 있어 밝은 화면과 어두운 화면 어느 쪽에도 튀지 않는 색을 쓴다.
    background_color: BRAND_COLOR,
    // 페이지가 뜬 뒤에는 provider/theme-provider.tsx의 theme-color가 대신한다.
    theme_color: BRAND_COLOR,
    icons: [
      { src: IMAGE.APP_ICON("icon-192"), sizes: "192x192", type: "image/png" },
      { src: IMAGE.APP_ICON("icon-512"), sizes: "512x512", type: "image/png" },
      // 안드로이드는 기기마다 다른 모양으로 자른다. 잘려도 되는 그림이라고 따로 알려야 흰 테두리가 생기지 않는다.
      {
        src: IMAGE.APP_ICON("maskable-512"),
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    // 안드로이드에서 아이콘을 길게 누르면 나온다.
    shortcuts: [
      { name: "QR 크게 보기", url: `${PATH.ABOUT}/#${URL_HASH.QR}` },
      { name: "전체 글", url: `${PATH.POSTS}/` },
      { name: "놀이", url: `${PATH.PLAY}/` },
    ],
  };
}

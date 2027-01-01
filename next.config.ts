import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { SITE_URL } from "./constants/site";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  trailingSlash: true,
  // Link와 router.push에 app/ 폴더에 없는 주소를 넣으면 타입 오류가 난다.
  typedRoutes: true,
  // 다시 그릴 필요가 없는 컴포넌트를 건너뛰는 코드를 빌드할 때 넣어 준다. useMemo와 useCallback을 새로 쓰지 않아도 된다.
  reactCompiler: true,
  // 같은 네트워크의 휴대폰에서 개발 서버를 열 때 버튼과 자동 새로고침이 되게 한다. 개발 서버에서만 쓰인다.
  allowedDevOrigins: [
    "*.local",
    "172.20.10.*",
    "172.30.*.*",
    "192.168.*.*",
    "10.*.*.*",
  ],
  experimental: {
    // Babel 플러그인을 설치하지 않고 Turbopack에 든 Rust판을 쓴다. 결과는 거의 같고 빌드가 더 빠르다.
    turbopackRustReactCompiler: true,
  },
  images: {
    // 정적 익스포트라 최적화 서버가 없다. unoptimized면 커스텀 loader도 호출되지 않는다.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.shields.io",
        pathname: "/**",
      },
    ],
  },
  assetPrefix: process.env.NODE_ENV === "production" ? SITE_URL : "",
  output: "export",
};

// Turbopack 호환: 플러그인은 문자열(모듈 이름)로 지정해야 직렬화 가능
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: ["rehype-slug", "rehype-highlight"],
  },
});

export default withMDX(nextConfig);

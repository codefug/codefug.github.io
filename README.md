# 이승현 블로그

개발자 이승현의 블로그입니다. 일하면서 푼 문제와 그때의 판단, 개발 밖에서 생각하고 겪은 것을 적습니다.

- 블로그: [codefug.github.io](https://codefug.github.io)
- 이력서: [codefug.github.io/resume](https://codefug.github.io/resume)
- LinkedIn: [이승현](https://www.linkedin.com/in/lee-seung-hyun-568565269/)

## 만든 방식

- Next.js App Router로 정적 익스포트(`out/`)를 만들어 GitHub Pages에 올립니다. 서버는 없습니다.
- 글은 MDX로 쓰고, 검색은 브라우저에서 MiniSearch로 합니다.
- 본문 폰트는 글에 쓰인 글자만 남겨 2MB에서 135KB로 줄여 내려보냅니다.
- 공유 미리보기 이미지는 글의 커버로 빌드할 때 만듭니다.
- 페이지 전환은 React의 `<ViewTransition>`을, 스크롤에 묶인 움직임은 CSS를 씁니다. 움직임 줄이기 설정을 따릅니다.

## 실행

Node.js 22 이상과 pnpm이 필요합니다.

```bash
pnpm install
pnpm dev         # 개발 서버
pnpm build       # 정적 빌드 (out/)
pnpm lint        # Biome 검사와 자동 수정
pnpm typecheck   # 타입 검사
```

빌드 결과를 로컬에서 볼 때는 자산 주소를 바꿔 빌드합니다.

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000 pnpm build && pnpm start
```

`main`에 푸시하면 GitHub Actions가 검사하고 빌드해 배포합니다.

## 구조

```text
app/          페이지와 RSS, 사이트맵
components/   화면 컴포넌트
constants/    카테고리, 메뉴, 사이트 정보
content/      이력서, 소개, 포춘쿠키 문구
lib/          글 읽기, 묶기, 검색
markdown/     글 (<id>/ko/frontmatter.mdx, content.mdx)
public/       이미지
scripts/      폰트와 공유 이미지 생성
```

글을 추가하는 방법과 커버 그림, 스타일 규칙은 [CLAUDE.md](CLAUDE.md)에 있습니다.

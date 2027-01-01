# codefug.blog

Next.js(App Router) 정적 익스포트로 만드는 개인 블로그. MDX로 글을 쓰고 GitHub Pages로 배포한다.
화면과 글은 한국어만 쓴다.

## 명령

**pnpm만 쓴다.** `npm install`은 `package.json`의 `engines`와 `.npmrc`의 `engine-strict`가 막는다. 일회성 실행은 `pnpm exec`, `pnpm dlx`로 한다.

```bash
pnpm dev             # 개발 서버
pnpm build           # 정적 빌드 (out/)
pnpm lint            # biome check --write, 글과 그림 검사
pnpm typecheck       # 주소 타입을 만들고 tsc --noEmit
```

빌드 결과는 JS와 CSS를 배포 주소에서 부른다. 로컬에서 확인하려면 주소를 바꿔 빌드한다.

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000 pnpm build && pnpm start
```

`main`에 푸시하면 린트, 타입 검사, 빌드를 거쳐 바로 배포된다.

## 직접 만들기 전에

훅, 유틸, 스크립트, 컴포넌트를 새로 쓰기 전에 이미 제공되는 것이 있는지 이 순서로 찾는다.

1. Next.js: `node_modules/next/dist/docs/`에서 검색한다. React와 브라우저 기본 기능도 함께 본다.
2. 이미 설치한 것: `@mantine/hooks`(타이머, 이벤트, 저장소, 교차 감지, 복사), `es-toolkit`(`sample`, `delay`, `orderBy`), `es-hangul`(자모 풀기, 초성, 조사), `date-fns`(날짜), `js-base64`, `zod/mini`(밖에서 온 값 검사), `d3-random`과 `d3-array`(씨앗이 있는 난수와 섞기), `@base-ui/react`, `@next/third-parties`, `@11ty/gray-matter`.
3. npm: 배포가 이어지고 널리 쓰이는 것을 고른다. 소스를 열어 지금 필요한 경우를 다 다루는지 본다.
4. 있는데도 직접 만들면 왜 그것으로 안 되는지 코드 주석에 적는다.

라이브러리를 올렸을 때는 직접 만든 것을 이제 대신해 주는지 변경 내역을 확인한다.

## 값을 두는 곳

한 컴포넌트만 쓰는 값은 그 파일 위쪽에 이름을 붙여 둔다. 둘 이상이 함께 쓰거나 서로 겹치면 안 되는 값만 아래에 모은다.

| 값 | 있는 곳 |
| --- | --- |
| 주소, `?`와 `#` 뒤의 이름, 지금 어느 페이지인지 견주는 함수 | `constants/path.ts` |
| 그림의 주소와 원본 크기 | `constants/image.ts`(`scripts/`도 읽는다) |
| sessionStorage 이름 | `constants/storage.ts` |
| 자바스크립트에서 묻는 화면 조건 | `constants/media-query.ts` |
| 놀이들이 함께 쓰는 값 | `constants/play.ts` |
| 밝은 화면과 어두운 화면에서 똑같아야 하는 색 | `app/globals.css`의 `--color-brand`, `--color-ink` |

- 받아야 완성되는 값은 함수로 둔다(`PATH.POST_DETAIL(id)`). 묶음은 `as const satisfies ConstantMap<...>`로 타입을 붙인다(`types/constant.ts`).
- `PATH`에 `app/` 폴더에 없는 주소를 적으면 타입 오류가 난다(`typedRoutes`). 페이지를 더하거나 옮긴 뒤에는 `pnpm typecheck`를 돌린다.
- React Compiler를 켜 두었다. `useMemo`, `useCallback`, `memo`는 새로 쓰지 않는다. 지금 있는 것은 그대로 두어도 된다.

## 린트가 지키는 규칙

아래는 어기면 `pnpm lint`와 CI가 막으므로 외우지 않아도 된다. 사람이 지킬 규칙이 기계로 잡을 수 있는 것이면 여기로 옮긴다.

| 규칙 | 있는 곳 |
| --- | --- |
| `<img>` 대신 `next/image`, `IntersectionObserver` 대신 `@mantine/hooks` | `biome.json` |
| 바텀시트, 창, 색종이, 토스트 라이브러리는 정해진 파일에서만 부르기 | `biome.json`의 `noRestrictedImports` |
| `page.tsx`를 `PageTransition`으로 감싸고 HTML 요소로 다시 감싸지 않기, `dark:` 대신 시맨틱 토큰 | `lint/*.grit` |
| 주소와 그림의 위치를 직접 적지 않기 | `lint/no-raw-address.grit` |
| React Compiler가 최적화하지 못하는 코드, `forwardRef` 대신 `ref` prop | `biome.json` |
| 본문 이미지 형식과 크기, 커버 크기와 색, 없는 글로 가는 링크 | `scripts/check-content.mjs` |

## 글 추가

`markdown/<날짜-id>/ko/` 아래에 `frontmatter.mdx`와 `content.mdx`를 둔다. 폴더 이름이 글 주소(`/posts/<날짜-id>`)가 된다.

```yaml
title: "제목"
excerpt: "목록에 보이는 요약"
date: "2026-05-27"
categories:
  - react # constants/categories.ts의 TAG_LIST에 있는 값. 첫 번째가 목록에서 제목 위에 보인다
header:
  teaser: /images/<id>/photo.webp # 선택. 사진 커버 글의 공유 미리보기 후보. 로고(/images/logos/)는 쓰이지 않는다
cover: /images/<id>/photo.webp # 선택. 본문 사진을 썸네일로 쓸 때만
coverFit: contain # 선택. 포스터처럼 잘리면 안 되는 cover
featured: true # 선택. 홈의 "대표 글" 목록에 올린다
hidden: true # 선택. 발행하지 않는다
```

### 커버 그림

공개하는 글은 `public/images/<id>/cover.svg`를 하나 그려 둔다(frontmatter `cover`가 있으면 그쪽이 우선).
둘 다 없는 공개 글은 `pnpm build`에서 막힌다. 목록 썸네일, 글 머리, 공유 미리보기가 모두 이 그림을 쓴다.
카테고리와 시리즈 순번은 목록이 제목 위에 글자로 보여 주므로 그림에 넣지 않는다.

- 기준 그림: `public/images/2026-10-13/cover.svg`. 이 스타일(플랫, 흰 면 + 잉크 외곽선)을 따른다.
- `viewBox="0 0 400 260"`, 배경 없음(투명). 가장자리에 붙이지 않고 가운데에 모은다.
- 색은 primary 인디고 계열과 무채색만 쓴다(`scripts/check-content.mjs`의 `COVER_COLORS`).
  바닥 그림자는 `fill="#4f46e5" fill-opacity="0.12"` (불투명한 연색은 다크 모드에서 떠 보인다).
- 글의 핵심 장면을 구체적으로. 글자는 짧은 토큰만, 기술명과 회사명은 쓰지 않는다.
- `rsvg-convert -w 600 -b '#eef2ff' cover.svg -o out.png`로 렌더링해 겹침을 확인한다.

### 본문 이미지

webp로 넣는다. 사진과 스크린샷은 가로 1600px 이하로 줄인다(정적 익스포트라 원본이 그대로 내려간다).

움직임이 곧 내용일 때(로딩, 스크롤, 크기 변화)만 소리 없는 mp4를 넣는다. `![설명](/images/<id>/x.mp4)`로 적고, 같은 이름의 `x.webp`를 함께 둔다.
이 그림이 재생하기 전과 움직임 줄이기 설정에서 보이므로, 멈춘 채로도 뜻이 통하는 장면을 고른다. 움직이는 webp는 멈출 수 없어 쓰지 않는다.

### 글 숨기기

`hidden: true`인 글은 **페이지가 생성되지 않는다.** 목록, 검색, RSS, 사이트맵에서 빠지고 `/posts/<id>`로 직접 접근해도 404다.
내리기로 한 글이 주소를 아는 사람에게만 열려 있으면 사실상 발행 상태로 남기 때문이다.

그 글로 향하던 링크도 404가 된다. `pnpm lint`가 남은 링크를 알려 주면 함께 정리한다.

## 빌드가 만드는 파일

모두 생성물이라 커밋하지 않는다.

- `public/og/<id>.jpg`: 공유 미리보기 이미지. `pnpm build`가 `scripts/og-images.mjs`로 커버에서 만든다.
- `assets/fonts/`: 사이트에 쓰인 글자만 남긴 본문 폰트. `pnpm dev`와 `pnpm build`가 `scripts/subset-font.mjs`로 만든다.
  개발 서버를 켠 뒤 처음 쓰는 글자는 기본 폰트로 보일 수 있고, 서버를 다시 켜면 맞춰진다.

## 카테고리

`constants/categories.ts`가 단일 원천이다. 태그를 `TAG_LIST`에 더하고 `CATEGORY_SECTIONS` 트리의 그룹에 넣으면
사이드바와 전체 글 필터에 나온다. 트리에 넣지 않은 태그는 `etc`로 처리돼 사이드바와 필터에 보이지 않는다.

표시 문구도 트리에 함께 적는다. 대분류와 그룹 모두 `label`, `description`이다.
여러 편으로 이어지는 태그(연재물, 프로젝트)를 추가하면 같은 파일의 `SERIES_INFO`에 이름과 소개를 넣는다.

## 날짜별 요소

홈 머리의 3D 그림은 달마다(새벽에는 부엉이로) 바뀌고, 특별한 날에는 배너와 헤더 표시가 함께 나온다. 내용은 모두 `constants/seasons.ts`에 있다.

- 날을 더하려면 `OCCASIONS`에 항목을 하나 넣는다. 설날처럼 해마다 바뀌는 날은 `lib/occasion-dates.ts`가 계산한다.
  `name`을 적으면 "다가오는 날" 목록과 남은 일수에 나온다. 기간의 첫날이 본래 날이 아니면 `mainDay`를 적는다.
- `pnpm dev`에서 주소에 `?today=12-25`(해마다 바뀌는 날은 `?today=2027-02-07`)를 붙이면 그날 화면이 보인다.
- 그림은 [Fluent Emoji 3D](https://github.com/microsoft/fluentui-emoji)(MIT)를 256px webp로 줄여 `public/images/seasonal/`에, 떨어지는 그림은 72px로 줄여 그 아래 `falling/`에 둔다. 직접 그리지 않는다.
- **지금 시각에 따라 달라지는 것은 모두 브라우저가 계산한다.** `useToday()`를 쓰고, 값이 오기 전에는 `components/ui/skeleton.tsx`를 보인다.
  컴포넌트에서 `new Date()`를 바로 부르면 빌드한 날이 HTML에 박히고, 날이 바뀐 뒤 React가 오류(#418)를 내며 페이지를 다시 그린다.
- 연도별 날짜표를 두지 않는다. 몇 년 동안 배포하지 않아도 맞아야 한다. 효과 라이브러리는 처음 터질 때만 받는다.

## 소개 페이지

- `/about`은 만난 자리에서 휴대폰으로 보여 주는 명함을 겸한다. 문구는 `content/about.ts`(하는 일을 프론트엔드로 한정하지 않는다), 연락처 파일은 `app/contact.vcf/route.ts`에 있다. 전화번호는 넣지 않는다.
- QR은 `qrcode.react`로 그린다(`components/about/qr-code.tsx`). 다크 모드에서도 흰 바탕에 짙은 색을 지킨다. `/about/#qr`로 열면 큰 QR이 바로 뜬다.
- 휴대폰 홈 화면에 설치하면 이 페이지로 열린다(`app/manifest.ts`). 아이콘을 바꾸려면 `assets/icons/app-icon.svg`를 고치고 `node scripts/app-icons.mjs`를 돌린다. 탭 아이콘과 기본 공유 그림까지 함께 바뀐다. 앱으로 열었을 때만 다르게 보일 것은 `[@media(display-mode:standalone)]:`로 정한다.
- 서비스 워커(오프라인 저장)는 두지 않는다. 설치에는 필요 없고, 저장해 둔 옛 글이 계속 보일 수 있다.

## 열리는 화면 고르기

| 상황 | 쓰는 것 |
| --- | --- |
| 글을 다 읽은 자리에서 이전 글과 다음 글을 보여 줄 때 | 언더레이(`components/post/post-underlay.tsx`) |
| 버튼을 눌러 긴 목록이나 내용을 볼 때(목차, 다가오는 날, QR) | `components/ui/lazy-bottom-sheet.tsx` |
| 누른 그림이나 코드를 크게 볼 때 | `components/mdx/lazy-overlay-modal.tsx` |
| 누른 일이 됐는지 알릴 때(복사, 실패). 누른 자리에서 결과가 보이면 쓰지 않는다 | `components/ui/toast.tsx`의 `showToast` |
| 두세 개 중 하나를 고를 때(보기 방식, QR 주소) | `components/ui/segmented-control.tsx` |
| 짧은 목록이나 여러 번 반복하는 결과(시리즈 목록, 룰렛, 사다리, 포춘쿠키) | 창 없이 그 자리에서 보여 준다 |

- 언더레이는 [토스의 underlay](https://toss.tech/article/deadend)를 따른다. 할 일이 끝난 자리에서 다음 할 일을 드러내는 장치라 버튼으로 여는 창 대신 쓰지 않는다.
- 열리는 화면은 `hooks/use-close-request.ts`로 안드로이드의 뒤로 가기에도 닫히게 한다.
- 손가락으로 누르는 버튼은 44px 이상으로 둔다. 마우스에서 작게 두려면 `pointer-coarse:h-11`을 함께 준다.
- 화면보다 길어질 수 있는 입력 화면은 다음으로 가는 버튼을 아래에 붙여 둔다(`sticky bottom-0`, 사다리타기).
- 토스 컴포넌트의 용도는 [TDS 문서](https://tossmini-docs.toss.im/tds-mobile/)에서 확인한다. 코드와 에셋은 가져오지 않는다.

## 어긋나기 쉬운 자리

- 눌렀을 때 받는 파일(`import()`, `next/dynamic`)은 받지 못했을 때를 그 자리에서 다룬다. 두면 읽던 글 전체가 오류 화면으로 바뀐다.
  그리는 부분은 `next/error`의 `catchError`로 감싸고, 여는 버튼은 알린 뒤 다시 누를 수 있게 한다.
- `animate().finished`를 기다린 뒤에는 요소가 아직 화면에 있는지(`isConnected`) 본다. 떼어 낸 요소의 움직임도 끝까지 돈다.
- 저절로 한 번만 보이는 것은 탭이 보일 때(`useDocumentVisibility`) 시작한다.
- 주소의 `?`와 `#`에는 무엇이든 올 수 있다. 모르는 값이면 기본 화면을 보인다. `#main-content`(본문으로 건너뛰기)도 붙는다.

## 놀이 페이지

- `/play` 아래에 있다. 하나를 더하려면 `constants/play.ts`에 항목을 넣고 `app/play/<이름>/page.tsx`를 만든다. 목록과 사이트맵에는 저절로 들어간다.
- 방문한 사람이 적은 내용은 서버로 보내지 않는다. 사다리는 주소의 `#` 뒤에만 담는다(`lib/ladder.ts`).
- 방문한 사람이 적은 글에는 `font-typed`를 쓴다. 본문 폰트에는 이 사이트에 쓰인 글자만 있다.
- 포춘쿠키는 다시 뽑을 수 있고, 마지막에 뽑은 것이 탭을 닫을 때까지 남는다(`lib/daily-cookie.ts`). `?today=2027-03-03`을 붙이면 다른 날의 접시가 나온다.
- 포춘쿠키 문구는 `content/fortunes.ts`에 있다. 새해 첫날과 설날 연휴에는 한 해의 운세가 나온다. 옛 문장은 [aphorisms](https://github.com/jjh2613/aphorisms)(CC BY 4.0)의 `verified`에서만 고르고 화면에 출처를 보인다.
- 구슬 경주는 물리 엔진 planck로 계산한다. 엔진을 부르는 `lib/marble-race.ts`는 출발할 때 `import()`로만 받고, 코스 모양은 `lib/marble-course.ts`에 둔다. "마블 룰렛"은 다른 서비스가 출원한 상표라 이름으로 쓰지 않는다.
- 놀이는 크고 길게 움직여도 된다. `transform`과 `opacity`만 움직이고 움직임 줄이기 설정을 지키는 것은 같다.

## 문구

- 화면 문구는 쓰는 컴포넌트에 바로 적는다.
- 여러 곳이 같이 쓰는 문구만 상수로 둔다. 사이트 제목, 설명, 저자명은 `constants/site.ts`, 메뉴 라벨과 설명은 `constants/navigation.ts`에 있다.
- 이력서 내용은 `content/resume.ts`에 타입이 있는 데이터로 둔다. 경력기술서는 두지 않는다(이력서 항목이 문제, 선택, 결과를 함께 담는다).

## 스타일

- 다크 모드를 지원한다. 색은 `bg-card`, `text-muted-foreground`, `border-border` 같은 시맨틱 토큰으로 쓴다.
- 움직임은 `app/globals.css` 끝에 모아 둔다. `transform`, `scale`, `opacity`만 움직이고 300ms 안팎으로 끝내며(놀이 페이지는 예외),
  움직임 줄이기 설정에서는 꺼진다. 첫 화면에 보이는 것은 투명하게 시작하지 않는다.
- 처음부터 보이는 이미지는 `next/image`에 `loading="eager"`를 준다. 그냥 `<img>`를 두면 느린 회선에서 이미지를 기다리느라 페이지 이동이 멈춘다.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

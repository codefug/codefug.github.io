export type DetailItem = { text: string; subItems?: string[] };
export type Category = { title?: string; details: DetailItem[] };
export type ResumeProject = {
  title: string;
  description: string;
  stack: string[];
  tasks?: string[];
  categories?: Category[];
};
export type SideProjectItem = {
  title: string;
  url?: string;
  github?: string;
  stack: string[];
  description: string;
  details: string[];
};
export type Contribution = { title: string; url: string; description?: string };
export type TitledItem = { title: string; duration: string; detail: string };

export const RESUME = {
  meta: {
    title: "이승현 이력서",
    description: "Web Frontend Developer 이승현의 이력서입니다.",
  },
  name: "이승현",
  role: "Web Frontend Developer",
  contact: {
    email: "Email",
    github: "GitHub",
    linkedin: "LinkedIn",
    linkedinValue: "in/lee-seung-hyun",
    linkedinHref: "https://www.linkedin.com/in/lee-seung-hyun-568565269/",
    blog: "Blog",
  },
  aboutMe: {
    title: "About Me",
    paragraphs: [
      "React와 TypeScript 기반의 2년차 프론트엔드 엔지니어입니다. \n좋은 구조는 사업 확장을 유연하게 하고, 작은 사용자 경험 개선도 잠재 사용자를 끌어낸다고 믿습니다. \n비즈니스의 성격을 고려하여 정해진 리소스 내에서 최선의 결과물을 만들기 위해 노력합니다.\n최근에는 AI를 활용하여 리소스의 한계를 극복하는 방안에 대해 깊게 고민하고 있습니다.",
    ],
  },
  workExperience: {
    title: "Work Experience",
    items: {
      allra: {
        company: "Allra Fintech",
        duration: "2025.10 - NOW",
        summary:
          "[B]누적 지급액 7조 원[/B], [B]이용 사업자 4.5만 명[/B] 규모로 온라인 사업자의 자금을 유동화하는 서비스를 개발하는 핀테크 기업",
        team: {
          name: "올라개발팀",
          duration: "2025.10 - NOW",
          summary:
            "선정산 웹 서비스인 [B]올라[/B]와 내부 어드민 서비스인 [B]올라 어드민[/B]의 프론트엔드 개발을 담당하고 있습니다.",
        },
      },
      pwc: {
        company: "Samil PwC Acceleration Center",
        duration: "2025.01 - 2025.10",
        summary:
          "회계, 세무, 컨설팅 등 삼일회계법인의 핵심 업무를 디지털 기술과 결합하여 운영 및 지원하는 기업",
        team: {
          name: "Digital팀",
          duration: "2025.01 - 2025.10",
          summary:
            "폐쇄망과 엄격한 보안 정책 아래에서 사내 서비스 통합 포털인 [B]Digital Finance[/B], AI 문서 분석 솔루션인 [B]Document AI[/B], 사내 디자인 시스템인 [B]SamilDevKit[/B]의 프론트엔드 개발을 담당했습니다.",
        },
      },
    },
  },
  sideProjects: {
    title: "Side Projects",
    items: [
      {
        title: "순록의 편지",
        url: "/posts/2024-12-25-project",
        github: "https://github.com/reindeer-letter/client",
        stack: ["Next.js", "TypeScript", "Zustand", "react-window"],
        description:
          "연말에 예약 편지를 보내는 서비스를 직접 기획해 제안하고 6인 팀으로 출시해, 연말 시즌 동안 실사용자 대상으로 운영했습니다.",
        details: [
          "SNS 인앱 브라우저에서 녹음과 파일 첨부가 깨지던 문제를 진입 시점에 외부 브라우저로 전환해 풀고, 편지 목록은 가상화로 렌더링 시간을 [B]47%[/B] 줄였습니다.",
        ],
      },
    ],
  },
  knowledgeSharing: {
    title: "Knowledge Sharing",
    posts: [
      {
        title: "Server Action의 큐는 어디까지 묶일까",
        url: "/posts/2026-01-29",
      },
      {
        title: "구조화된 데이터는 왜 필요할까",
        url: "/posts/2026-08-15",
      },
    ],
  },
  openSource: {
    title: "Open Source Contributions",
    items: [
      {
        title: "OpenReplay",
        url: "https://github.com/openreplay/openreplay/issues/4476",
      },
      {
        title: "Next.js",
        url: "https://github.com/vercel/next.js/issues/92601",
      },
    ],
  },
  education: {
    title: "Education",
    items: [
      {
        title: "인천대학교 졸업 (영어영문학과, 컴퓨터공학과 복수전공)",
        duration: "2017.03 - 2024.08",
        detail: "학점: 3.7 / 4.5 (전공: 4.02 / 4.5)",
      },
      {
        title: "코드잇 스프린트 FE 부트캠프 수료",
        duration: "2024.03 - 2024.09",
        detail: "",
      },
    ],
  },
  certification: {
    title: "Certification",
    items: [
      {
        title: "AWS Certified Cloud Practitioner (CLF)",
        duration: "2026.08 취득",
        detail: "",
      },
      {
        title: "OPIc IH (Intermediate High)",
        duration: "2023.07 취득",
        detail: "",
      },
    ],
  },
  summary:
    "React와 TypeScript 기반의 2년차 프론트엔드 엔지니어입니다. 좋은 구조는 사업 확장을 유연하게 하고, 작은 사용자 경험 개선도 잠재 사용자를 끌어낸다고 믿습니다. 비즈니스의 성격을 고려하여 정해진 리소스 내에서 최선의 결과물을 만들기 위해 노력합니다.",
  projects: {
    allraAiAnalysis: {
      title: "allra-ai-analysis",
      description:
        "백엔드1팀이 초기 구성했던 [B]AI 분석 도구[/B]로, 올라의 레포를 한곳에 모은 팀 공용 작업 공간입니다([L:https://allrafintech.co.kr/blog/140]백엔드1팀 소개 글[/L]). 프론트개발팀의 합류 작업을 주도했습니다.",
      stack: ["OpenReplay", "GitHub Actions"],
      categories: [
        {
          title: "프론트팀 합류와 통합 개발 컨벤션 수립",
          details: [
            {
              text: "프론트개발팀과 백엔드1팀이 올라개발팀으로 통합됐지만, 이 도구는 분석 경로가 서버 코드와 서버 로그에 고정돼 프론트 작업에 쓰이지 않았습니다.",
            },
            {
              text: "[B]프론트 단 하네스를 재정비[/B]하면서 OpenReplay 세션 리플레이를 분석 흐름에 붙였고, 이슈, PR, 커밋 규칙 같은 팀 컨벤션은 백엔드 팀원들과 함께 만들어 [B]문서와 CI 검증으로 남겼습니다[/B].",
            },
            {
              text: "합류 뒤에는 프론트 작업도 백엔드와 같은 흐름으로 분석되고 위키에 기록으로 남아, 올라개발팀이 [B]프론트와 백엔드 구분 없이 한 기준으로 일하게[/B] 됐습니다.",
            },
          ],
        },
      ],
    },
    allra: {
      title: "Allra",
      description:
        "사업자가 정산일 전에 매출을 미리 받는 [B]선정산 업계 1위[/B] 서비스입니다. 레거시 코드의 Next.js 마이그레이션 직후 합류해, 프론트엔드 3명 중 한 명으로 성능과 안정성 개선을 주도했습니다.",
      stack: [
        "Next.js",
        "TypeScript",
        "tRPC",
        "TanStack Query",
        "Zustand",
        "MSW",
        "Playwright",
        "Storybook",
      ],
      categories: [
        {
          title: "API 계층 tRPC 전환 제안과 점진 이관",
          details: [
            {
              text: "Server Action 기반 API 계층에서는 [L:https://codefug.github.io/posts/2026-01-29]요청이 순차 처리돼 워터폴이 불가피[/L]했고, [B]배포마다 Version Skew로 요청이 실패[/B]했으며, MSW와도 호환되지 않았습니다.",
            },
            {
              text: "기존 개발 구조와 다르지 않으면서 부가 기능을 갖춘 기술을 찾아 [B]tRPC 전환을 제안[/B]해 팀에 채택됐고, [B]도메인 단위로 운영 중단 없이 이관[/B]했습니다.",
            },
            {
              text: "그 결과 [B]첫 화면의 전체 데이터 요청 시간이 49%[/B] 줄었고 배포 직후 요청이 실패하던 일이 사라졌으며, [B]tRPC-MSW 핸들러 하나로 E2E와 스토리북의 모킹을 통합하고 MSW 환경을 구축[/B]했습니다.",
            },
          ],
        },
        {
          title: "인증 상태 관리 구조 재설계",
          details: [
            {
              text: "클라이언트가 [B]자체 계산한 시각으로 세션 만료를 판단[/B]해 서버 기준과 어긋났고, 이를 막는 대응 코드가 계속 늘고 있었습니다.",
            },
            {
              text: "[B]만료 판단을 서버 응답 기준으로[/B] 바꾸고 인증이 필요한 쿼리는 인증 확정 뒤에만 활성화해 [B]비로그인에서는 요청 자체가 나가지 않게[/B] 했으며, 기존 응답과 신규 응답을 함께 처리해 [B]운영 중단 없이 교체[/B]했습니다.",
            },
            {
              text: "그 결과 임시 대응 코드와 비로그인 인증 호출이 사라졌고, [B]세션 만료 정책이 코드 한 곳에 명시[/B]돼 [L:https://allra.co.kr/blogs/265]업계 최초 ISMS 인증[/L] 획득에 기여했습니다.",
            },
          ],
        },
        {
          title: "주요 페이지 SSR 구조 설계",
          details: [
            {
              text: "로그인 여부와 뷰포트를 클라이언트에서만 판정해, 상품마진과 정산달력 같은 핵심 페이지의 서버 HTML에는 스켈레톤과 GNB, 푸터만 담기고 [B]크롤러가 본문을 읽지 못했습니다[/B].",
            },
            {
              text: "세션 쿠키가 없는 요청은 백엔드 호출 없이 [B]서버에서 비로그인으로 확정[/B]하고 UA로 뷰포트를 골라 본문을 서버에서 그리게 했고, 로그인 사용자는 서버가 인증 API를 기다리지 않도록 확인을 브라우저에 남겼습니다.",
            },
            {
              text: "그 결과 상품마진 페이지 기준 비로그인 LCP가 [B]80%[/B] 단축됐고, [L:https://codefug.github.io/posts/2026-09-22]스켈레톤뿐이던 페이지 소스에 본문이 실리면서[/L] [B]검색 엔진이 읽을 콘텐츠가 생겨 SEO가 개선[/B]됐습니다.",
            },
          ],
        },
        {
          title: "셀러 웹 첫 방문 로딩 개선",
          details: [
            {
              text: "로그인 여부와 기기별로 한쪽 화면만 그리는데도 숨겨진 히어로 이미지와 쓰지 않는 폰트 굵기, 계약 서명에서만 쓰는 PDF 워커까지 [B]첫 방문에 모두 내려받고[/B] 있었습니다.",
            },
            {
              text: "페이지별 기준선을 잰 뒤 변경마다 전후를 측정하며 폰트 preload 해제, 기기별 이미지 한 장만 받기, LCP 요소 서버 렌더, PDF 워커 지연 로드를 적용했고, [B]이득보다 복잡도가 큰 분리는 측정 후 채택하지 않았습니다[/B].",
            },
            {
              text: "그 결과 홈 기준 첫 방문 전송량이 [B]46%[/B], 모바일 LCP가 [B]49%[/B] 줄었고, LCP 배너를 서버에서 그린 셀러 금융관은 모바일 LCP가 [B]81%[/B] 줄었습니다.",
            },
          ],
        },
        {
          title: "HTML 업로드 기반 이벤트 페이지 구조 설계",
          details: [
            {
              text: "마케팅팀이 직접 만든 인터랙티브 페이지로 이벤트를 운영하려 했지만, 이벤트 본문은 에디터 내용만 받아 [B]스크립트가 있는 페이지를 올릴 수 없었습니다[/B].",
            },
            {
              text: "외부 호스팅, DB 저장, 에디터 확장을 비교해 [B]별도 도메인에 올린 파일을 sandbox iframe으로 렌더[/B]하고, 셀러 페이지 이동은 막되 외부 폼과 블로그는 새 탭으로 열리게 제약했습니다.",
            },
            {
              text: "마케팅팀이 [B]배포 없이 파일만 올려 이벤트를 열고 고치게[/B] 됐고, 상세 본문을 서버에서 그려 이벤트 상세 CLS도 [B]95%[/B] 줄였습니다.",
            },
          ],
        },
        {
          title: "오버레이 우선순위 시스템 도입",
          details: [
            {
              text: "조건에 따라 자동으로 뜨는 오버레이가 늘면서 동시에 겹쳐 뜨거나 [B]필수 안내가 다른 오버레이에 묻혔고[/B], z-index를 오버레이마다 개별 대응하고 있었습니다.",
            },
            {
              text: "이런 오버레이가 계속 늘어난다는 방향을 기획, 디자인팀과 먼저 확인한 뒤, 흩어져 있던 모달 방식을 범용 훅 하나로 모으고 [B]우선순위를 배열 하나로 선언[/B]했습니다.",
            },
            {
              text: "겹침과 묻힘이 더 생기지 않았고, 이후 진행된 VIP 제도의 오버레이 두 가지는 [B]배열에 추가하는 것만으로 빠르게 구현[/B]할 수 있었습니다.",
            },
          ],
        },
        {
          title: "E2E 테스트 구조 설계와 CI 비용 개선",
          details: [
            {
              text: "계약 플로우처럼 유저 상태에 따라 분기가 많은 다단계 흐름을 수동 QA로 감당하기 어려웠고, 코드 한 줄을 바꿔도 다른 페이지의 플로우를 다시 확인해야 했습니다.",
            },
            {
              text: "검증과 행동을 나눈 테스트 계층과 스토리북과 같은 fixture를 쓰는 API 목킹으로 [L:https://allrafintech.co.kr/blog/137]E2E 구조를 설계[/L]했고, 한 번 만든 빌드를 샤드끼리 나눠 써 테스트가 [B]세 배 넘게[/B] 늘어도 CI 시간을 유지했습니다.",
            },
            {
              text: "운영하면서는 GitHub Actions가 job마다 분 단위로 올려 청구한다는 점을 확인해 샤드 수를 고정하고 준비 단계를 줄여, CI 1회에 청구되는 [B]Actions 사용 시간을 44%[/B] 줄였습니다.",
            },
          ],
        },
      ],
      tasks: [
        "초기셀러 지원제도 도입",
        "VIP 혜택 제도 도입",
        "[L:https://allra.co.kr/blogs/265]ISMS 인증[/L] 프론트엔드 대응",
        "API 계층 tRPC 전환",
      ],
    },
    setupGuide: {
      title: "올라 추가설정 가이드 (Chrome 확장 프로그램)",
      description:
        "셀러가 쇼핑몰 판매자센터에서 올라 추가계정을 직접 설정하도록 화면 옆에서 단계별로 안내하는 확장 프로그램입니다. 확장, 셀러 웹 연동, 어드민 관리 화면의 설계와 구현, 스토어 출시까지 프론트엔드를 단독으로 맡았습니다.",
      stack: ["WXT", "React", "TypeScript", "Zod", "Storybook"],
      categories: [
        {
          title: "운영 편의를 위한 스키마 드리븐 가이드 설계",
          details: [
            {
              text: "추가계정 설정을 대신하던 크롤링이 쇼핑몰의 자동화 차단에 자주 막혀 셀러를 확장으로 안내하려 했지만, 확장은 [B]문구 하나를 고쳐도 웹스토어 심사[/B]를 다시 거쳐야 했습니다.",
            },
            {
              text: "화면 구성은 서버가 내려주는 JSON으로, 렌더러와 단계 판정은 확장 코드로 나누고, Zod 스키마를 정본으로 [B]스키마 버전을 두어 구버전 확장과의 호환[/B]을 지켰습니다.",
            },
            {
              text: "쿠팡 3개 채널 가이드를 이 구조로 출시했고, 출시 당일 발견된 경로 누락도 [B]재심사 없이 가이드 데이터만 고쳐 당일 반영[/B]했습니다.",
            },
          ],
        },
        {
          title: "셀러 웹과 확장 사이 브릿지 설계",
          details: [
            {
              text: "확장이 계정을 대신 만들면 약관상 셀러 계정이 제재될 수 있어, [B]셀러가 직접 조작하고 확장은 안내만[/B] 하는 구조가 필요했습니다.",
            },
            {
              text: "로그인 정보 대신 웹이 발급한 [B]1회용 티켓을 가이드 전용 토큰으로 교환[/B]하게 했고, service worker는 메시지 전달만, 상태는 사이드 패널이 갖게 해 동기화 장치를 걷어냈습니다.",
            },
            {
              text: "단계는 쇼핑몰 화면을 읽지 않고 [B]탭 주소 이동만으로 판정[/B]해 최소 권한으로 동작하게 했고, 가이드가 바뀌어도 셀러 웹은 배포할 필요가 없게 했습니다.",
            },
          ],
        },
      ],
    },
    knack: {
      title: "Knack",
      description:
        "사내 구성원이 업무 지식을 Claude 스킬로 만들어 공유하는 사내 플러그인 플랫폼입니다. 올라 스쿼드 디자이너가 쓰는 디자인 QA 플러그인을 설계해 기여했습니다.",
      stack: ["Claude Code", "Storybook", "Playwright"],
      categories: [
        {
          title: "디자이너 권한 위임을 위한 디자인 QA 워크플로우 설계",
          details: [
            {
              text: "디자인 QA마다 디자이너와 프론트엔드 개발자 사이에 오가는 소통이 많아 팀에서 [B]디자이너에게 일부 수정 권한을 위임[/B]하기로 했지만, 코드를 다루지 않던 디자이너가 그대로 변경을 올리면 의도하지 않은 수정이 섞일 위험이 있었습니다.",
            },
            {
              text: "위임의 큰 방향은 팀과 정하고 흐름은 직접 설계해, PR 화면을 로컬 스토리북으로 띄우는 단계부터 커밋과 PR 코멘트까지 [B]디자이너가 대화로 진행하는 스킬[/B]로 만들고, push는 QA 브랜치에만 허용했습니다.",
            },
            {
              text: "수정이 의도한 화면만 바꿨는지는 기준 이미지를 커밋하는 기존 VRT 대신 QA마다 수정 전후를 임시로 찍어 비교하는 [B]일회성 VRT[/B]로 검증하게 해, 디자이너가 비교 보고서로 변경을 확인한 뒤 PR 코멘트로 개발 담당자에게 넘기는 흐름을 갖췄습니다.",
            },
          ],
        },
      ],
    },
    allraAdmin: {
      title: "Allra Admin",
      description:
        "PHP 기반 레거시 어드민을 Next.js 모노레포로 옮기는 마이그레이션 프로젝트로, 운영팀이 쓰는 관리 화면을 이관하고 신규 화면을 추가했습니다.",
      stack: [
        "Next.js",
        "TypeScript",
        "Turborepo",
        "TanStack Query",
        "TanStack Table",
        "MSW",
        "Storybook",
      ],
      categories: [
        {
          title: "셀러 화면과 같은 렌더러를 쓰는 어드민 미리보기 설계",
          details: [
            {
              text: "확장 가이드는 개발자가 설정값에 JSON을 직접 넣어, [B]형식 하나만 틀려도 그 쇼핑몰 셀러 전체가 안내 대신 오류 화면[/B]을 볼 수 있었습니다.",
            },
            {
              text: "가이드 화면을 패키지로 분리해 어드민 미리보기가 [B]셀러와 같은 컴포넌트를 그리게[/B] 하고, 정해진 값은 선택으로만 넣으며 저장 전 스키마 오류와 변경 요약을 확인하게 했습니다.",
            },
            {
              text: "이벤트 HTML 업로드에도 미리보기를 붙여, 가이드와 이벤트 모두 [B]코드나 JSON을 손대지 않고 셀러에게 나갈 화면을 먼저 확인[/B]한 뒤 바꾸게 됐습니다.",
            },
          ],
        },
      ],
      tasks: [
        "초기성장지원제도 지급 관리 화면 개발",
        "회수 관리 화면 신규 구축",
        "[L:https://allra.co.kr/blogs/265]ISMS 인증[/L] 프론트엔드 대응",
        "API 모킹 환경 및 스토리북 PR 프리뷰 배포 구축",
      ],
    },
    digitalFinance: {
      title: "Digital Finance",
      description:
        "삼일 내외부 서비스와 고객사를 한곳에서 관리하는 통합 포털입니다. 진행 중이던 프로젝트를 인수해 백엔드 2명과 함께 프론트엔드를 단독으로 맡아 프로덕션 배포까지 수행했습니다.",
      stack: ["React", "Vite", "TypeScript", "TanStack Query", "Docker"],
      categories: [
        {
          title: "사내 CSP 정책 대응 에디터 교체와 이미지 리사이즈 모듈 개발",
          details: [
            {
              text: "기존 에디터가 [B]사내 CSP 정책에 걸려 사용할 수 없었고[/B], 회계 도메인 특성상 보안 정책 통과가 배포의 전제 조건이었습니다.",
            },
            {
              text: "CSP를 통과하는 에디터로 교체하고 [B]이미지 리사이즈 모듈을 직접 개발[/B]해 붙여, 보안 정책을 지키면서 이미지 업로드 안정성을 확보했습니다.",
            },
          ],
        },
        {
          title: "TanStack Query 도입으로 서버 상태와 UI 상태 분리",
          details: [
            {
              text: "서버 응답과 UI 상태가 zustand 스토어 하나에 섞여 있어, [B]캐싱과 동기화를 수동으로 관리하는 코드[/B]가 흩어져 있었습니다.",
            },
            {
              text: "서버 상태를 TanStack Query로 옮겨 UI 상태와 분리하고 수동 캐싱, 동기화 코드를 걷어내 [B]상태의 책임과 예측 가능성[/B]을 확보했습니다.",
            },
          ],
        },
      ],
      tasks: [
        "진행 중이던 프로젝트 인수 및 프로덕션 배포",
        "빌드 환경 Vite 마이그레이션 (번들 58% 감소)",
        "TanStack Query 도입",
        "보안 정책 대응 에디터 교체",
      ],
    },
    documentAi: {
      title: "Document AI",
      description:
        "AI가 보고서를 분석하는 문서 분석 솔루션으로, 설계부터 배포까지 프론트엔드를 단독으로 담당했습니다.",
      stack: ["Next.js", "TypeScript", "PDF.js", "Docker"],
      categories: [
        {
          title: "PDF.js 기반 PDF Viewer 구축",
          details: [
            {
              text: "PDF를 세밀하게 제어해야 하는 요구를 기존 래퍼가 지원하지 않아, [B]PDF.js로 Viewer를 직접 구현[/B]했습니다.",
            },
            {
              text: "또한 [B]무거운 파싱을 Web Worker로 옮기고[/B] react-window로 보이는 범위만 렌더하도록 직접 구현했습니다.",
            },
          ],
        },
      ],
      tasks: [
        "프론트엔드 설계부터 배포까지 단독 수행",
        "PDF.js 기반 PDF 뷰어 구현",
        "코드 스플리팅으로 초기 번들 74% 감소",
        "Docker 이미지 경량화 (2.22GB → 195MB)",
      ],
    },
  } satisfies Record<string, ResumeProject>,
};

export type ResumeProjectKey = keyof typeof RESUME.projects;
export type CompanyKey = keyof typeof RESUME.workExperience.items;

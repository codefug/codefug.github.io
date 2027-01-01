import type { Route } from "next";
import { PATH } from "@/constants/path";

export type DetailItem = { text: string };
export type Category = {
  title?: string;
  details: DetailItem[];
};
export type ResumeProject = {
  title: string;
  description: string;
  stack: string[];
  tasks?: string[];
  categories?: Category[];
};
export type SideProjectItem = {
  title: string;
  duration: string;
  url?: Route;
  github?: string;
  stack: string[];
  description: string;
  details: string[];
};
export type Contribution = { title: string; url: Route };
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
    blog: "Blog",
  },
  aboutMe: {
    title: "About Me",
    paragraphs: [
      "진짜 문제를 찾아, 다시 일어나지 않게 만드는 2년차 프론트엔드 엔지니어입니다.\n환경이 바뀌어도 되풀이되지 않도록 시스템으로 해결하고, 기술로 모두의 효율을 높이는 일을 즐깁니다.\n최근에는 개발자가 아니어도 누구나 안정적으로 프로덕트에 직접 영향을 줄 수 있는 구조를 설계하고 있습니다.",
    ],
  },
  workExperience: {
    title: "Work Experience",
    items: {
      allra: {
        company: "Allra Fintech",
        duration: "2025.10 - NOW",
        summary:
          "[B]누적 지급액 8조 원[/B], 온라인 사업자의 자금 흐름을 돕는 서비스를 만드는 핀테크 기업",
        team: {
          name: "올라개발팀",
          duration: "2025.10 - NOW",
          summary:
            "선정산 서비스인 [B]올라[/B]와 내부 어드민 서비스인 [B]올라 어드민[/B]의 프론트엔드 개발을 담당하고 있습니다.",
        },
      },
      pwc: {
        company: "Samil PwC Acceleration Center",
        duration: "2025.01 - 2025.10 (인턴 6개월 후 정규직 전환)",
        summary:
          "삼일회계법인의 회계, 세무, 컨설팅 업무를 디지털 기술로 지원하는 기업",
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
        duration: "2024.12 - 2025.01",
        url: PATH.POST_DETAIL("2024-12-25-project"),
        github: "https://github.com/reindeer-letter/client",
        stack: ["Next.js", "TypeScript", "Zustand", "react-window"],
        description:
          "연말에 예약 편지를 보내는 서비스를 직접 기획해 제안했습니다. 6인 팀으로 출시해 연말 시즌 동안 실제 사용자를 받으며 운영했습니다.",
        details: [
          "SNS 인앱 브라우저에서 일부 기능이 동작하지 않던 문제는 기능마다 고치는 대신, 들어오는 시점에 외부 브라우저로 보내거나 안내해 한 번에 해결했습니다.",
          "데이터가 쌓일수록 느려지던 화면은 보이는 것만 그리는 가상화를 적용해, 렌더링 시간을 [B]절반 가까이(47%)[/B] 줄였습니다.",
        ],
      },
    ],
  },
  knowledgeSharing: {
    title: "Knowledge Sharing",
    posts: [
      {
        title: "심사를 기다리지 않는 확장 프로그램",
        url: PATH.POST_DETAIL("2026-12-18"),
      },
      {
        title: "AI로 만든 이벤트 페이지를 올라 선정산 서비스에 올리는 구조",
        url: PATH.POST_DETAIL("2026-12-21"),
      },
      {
        title: "조회를 Server Action에서 Route Handler로 옮긴 이유",
        url: PATH.POST_DETAIL("2026-01-29"),
      },
      {
        title: "먼저 받을 것을 다시 정해 첫 화면을 다섯 배 빠르게 만들기",
        url: PATH.POST_DETAIL("2026-10-13"),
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
    ] satisfies Contribution[],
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
  projects: {
    designQa: {
      title: "AI로 진행하는 디자인 QA",
      description:
        "비개발자가 개발 환경을 몰라도 화면을 직접 고치고 확인할 수 있게 만든 AI 작업 환경입니다. 설계부터 팀 플러그인 배포까지 맡았습니다.",
      stack: ["Claude Code", "Playwright", "Storybook", "Docker"],
      categories: [
        {
          title: "비개발자가 안전하게 화면을 고치는 작업 환경 설계",
          details: [
            {
              text: "디자이너는 화면을 조금만 바꾸고 싶어도 개발자가 고칠 때까지 기다려야 했습니다. 직접 고치더라도 의도하지 않은 변경이 섞였는지 확인할 방법이 없었습니다.",
            },
            {
              text: "그래서 디자이너가 대화만으로 화면을 고치고 올리면서도, [B]위험한 변경은 개발자가 확인하는 환경[/B]을 AI 스킬로 설계했습니다. 같은 환경에서 찍은 수정 전후 화면을 비교해 의도하지 않은 변경을 찾아내고, 영향 범위가 넓은 변경은 스킬이 개발자에게 넘깁니다.",
            },
            {
              text: "결과적으로 디자이너가 [B]개발자의 수정을 기다리는 시간이 줄었습니다[/B]. 개발자도 모든 화면을 다시 보는 대신 위험한 변경과 최종 결과만 확인하면 되도록 바뀌었습니다.",
            },
          ],
        },
      ],
    },
    allraAiAnalysis: {
      title: "allra-ai-analysis",
      description:
        "백엔드팀이 만든 AI 하네스로, 올라의 레포를 한곳에 모아 분석하는 작업 공간입니다([L:https://allrafintech.co.kr/blog/140]회사 블로그 소개 글[/L]). 프론트엔드팀의 합류 작업을 주도했습니다.",
      stack: ["Claude Code", "OpenReplay", "GitHub Actions"],
      categories: [
        {
          title: "백엔드 중심의 AI 하네스를 프론트엔드까지 확장",
          details: [
            {
              text: "기존 하네스는 분석 경로가 서버 코드와 로그에 맞춰져 있었기에, 화면에서 생긴 문제에는 사용하기 어려웠습니다. 레포마다 이슈와 PR 규칙도 서로 달랐습니다.",
            },
            {
              text: "그래서 [B]화면부터 서버까지 한 흐름으로 분석하는 구조[/B]로 넓히고, 서버 로그에 남지 않는 문제는 세션 리플레이로 찾게 했습니다. 팀의 규칙은 한곳에만 두고, 기계가 찾을 수 있는 것은 CI와 린트가 검사하게 했습니다.",
            },
            {
              text: "결과적으로 프론트엔드와 백엔드가 [B]원인 분석부터 이슈, PR까지 같은 흐름으로 일할 수 있게[/B] 되었고, 작업 기록도 한곳에 쌓이게 되었습니다.",
            },
          ],
        },
      ],
    },
    allra: {
      title: "올라 선정산 서비스",
      description:
        "사업자가 정산일 전에 매출을 미리 받는 [B]선정산 업계 1위[/B] 서비스입니다. 레거시 코드를 Next.js로 옮긴 직후 합류해, 프론트엔드 3명 중 한 명으로 개발 경험과 안정성, 성능 개선을 주도했습니다.",
      stack: [
        "Next.js",
        "TypeScript",
        "TanStack Query",
        "Zustand",
        "MSW",
        "Playwright",
        "Storybook",
      ],
      categories: [
        {
          title: "마케팅팀이 직접 올리는 이벤트 페이지와 iframe 브릿지 설계",
          details: [
            {
              text: "AI가 발전함에 따라 마케팅팀이 인터랙티브 페이지를 직접 만드는 일이 많아졌습니다. 이 페이지들이 기존 서비스 페이지 안에 들어가야 했기에 개발자의 공수가 늘어났고, 이는 곧 병목이 되었습니다.",
            },
            {
              text: "그래서 마케팅팀이 자유롭게 페이지를 추가하면서도 제약 사항은 시스템이 통제할 수 있는 구조를 설계했습니다. 페이지는 [L:https://codefug.github.io/posts/2026-12-21]sandbox iframe[/L]에 띄우고, 화면 연동부터 데이터 저장까지 [B]서비스와 iframe 사이에 필요한 모든 기능을 처리하는 브릿지[/B]를 [L:https://codefug.github.io/posts/2026-12-22]구현[/L]했습니다.",
            },
            {
              text: "문서에 적은 규칙은 AI가 빠뜨릴 수 있어, [B]강한 제약부터 쌓는 역피라미드 구조[/B]로 역할을 나눴습니다. [L:https://codefug.github.io/posts/2026-12-25]인터랙티브 페이지에서 직접 사용하는 SDK, 업로드 전에 실행하는 점검 스크립트, 구현할 때 사용하는 AI 스킬[/L]입니다. SDK는 최소한의 기능으로 통신에만 집중시키고, 코드로 찾을 수 있는 문제는 점검 스크립트가 막게 했습니다. [L:https://codefug.github.io/posts/2026-12-26]스킬 문서[/L]에는 코드로 막을 수 없는 판단만 최소로 남겼습니다.",
            },
            {
              text: "결과적으로 마케팅팀이 이벤트를 열고 고칠 때 [B]개발과 배포를 기다리는 시간이 없어졌습니다[/B]. AI가 실수한 페이지는 올리기 전에 걸러지고, 설령 이벤트 페이지가 깨지더라도 서비스는 영향을 받지 않게 되었습니다.",
            },
          ],
        },
        {
          title: "API 계층 Route Handler 전환 제안과 점진 이관",
          details: [
            {
              text: "기존 API 아키텍처는 개발 편의성을 위해 Server Action을 기본 통신 방식으로 사용하고 있었습니다. 하지만 조회까지 Server Action으로 호출하다 보니 순차 처리되어 워터폴이 생겼습니다. 또한 Server Action의 특성상 배포할 때마다 Version Skew로 요청이 실패했고, MSW 같은 서드파티 도구도 지원하지 않는 경우가 많았습니다.",
            },
            {
              text: "그래서 [L:https://codefug.github.io/posts/2026-01-29]관계없는 조회끼리도 서로를 기다리는 원인과 범위를 직접 분석[/L]해 [B]팀을 설득했고, Route Handler 전환안이 채택[/B]되었습니다. 함수처럼 호출하던 인터페이스는 유지하면서도 표준 HTTP 요청을 사용하는 구조를 설계했고, 도메인 단위로 나눠 운영 중단 없이 옮겼습니다.",
            },
            {
              text: "결과적으로 사용자가 첫 화면의 데이터를 기다리는 시간이 [B]절반 가까이(49%) 줄었고[/B], 배포 직후에도 요청이 실패하지 않게 되었습니다. 지원하지 않던 서드파티 도구도 그대로 사용할 수 있게 되었습니다.",
            },
          ],
        },
        {
          title: "자동으로 뜨는 오버레이의 우선순위 시스템 설계",
          details: [
            {
              text: "팝업과 온보딩처럼 자동으로 뜨는 오버레이가 점점 많아졌습니다. 각자의 조건만 보고 열리다 보니 서로 겹치거나 필수 안내가 묻히는 일이 생겼습니다.",
            },
            {
              text: "앞으로도 오버레이가 계속 늘어날 것이라는 점을 기획, 디자인팀과 먼저 확인했습니다. 그래서 겹칠 때마다 z-index를 올리는 대신, 각 컴포넌트는 열릴 조건만 선언하고 시스템이 [B]우선순위가 가장 높은 하나만 여는 구조[/B]를 설계했습니다.",
            },
            {
              text: "이제 오버레이는 [B]더 이상 겹치지 않고[/B], 다른 개발자도 한 줄만 추가하면 새로운 오버레이를 띄울 수 있게 되었습니다.",
            },
          ],
        },
        {
          title: "사용자 조건에서 다시 측정한 웹 성능 개선과 SSR",
          details: [
            {
              text: "처음 방문하는 사용자는 대부분 휴대폰으로 들어오는데, 같은 조건에서 측정해 보니 첫 화면이 다 보이기까지 너무 오랜 시간이 걸렸습니다. 핵심 페이지에서는 로그인하지 않은 사용자도 인증 API의 응답이 올 때까지 스켈레톤만 봐야 했고, 데이터가 많은 화면은 클릭과 입력에 늦게 반응했습니다.",
            },
            {
              text: "그래서 널리 권하는 최적화를 그대로 따르지 않고, [B]사용자 조건에서 측정해 이득인 것만 골라 적용[/B]했습니다. 첫 화면을 오히려 늦추던 [L:https://codefug.github.io/posts/2026-10-13]폰트 preload를 끄고, 이미지는 브라우저가 화면 크기에 맞는 한 장만 가장 먼저 받게[/L] 했습니다. 지연 로드는 [L:https://codefug.github.io/posts/2026-11-03]결국 받는 양과 처음 열 때의 지연까지 고려해[/L] 사용성이 좋아지는 경우에만 사용했습니다.",
            },
            {
              text: "SSR은 [L:https://codefug.github.io/posts/2026-09-22]비로그인 상태의 핵심 페이지[/L]에만 적용해, 서버가 인증 API를 기다리지 않고 본문부터 그리게 했습니다. 렌더링이 무거운 컴포넌트는 사용자의 입력에 먼저 반응할 수 있도록 React의 동시성 기능(useTransition, useDeferredValue)을 적용했습니다.",
            },
            {
              text: "결과적으로 처음 방문한 사용자의 [B]첫 화면이 최대 5배 빨라졌습니다(LCP 81%, FCP 60%, CLS 97% 감소)[/B]. 이제 화면 밀림 없이 내용을 바로 읽고, 데이터가 많은 화면에서도 기다림 없이 조작할 수 있게 되었습니다.",
            },
          ],
        },
      ],
      tasks: [
        "선정산 신청과 계약 로직 전체 리팩토링",
        "마케팅팀이 직접 여는 이벤트 시스템 설계(iframe SDK, 어드민 게시, AI 스킬)",
        "VIP 제도, 초기셀러 지원제도, 정산 캘린더 등 신규 서비스 개발",
        "[L:https://allrafintech.co.kr/blog/137]E2E 테스트[/L], 시각적 회귀 테스트, 오류 모니터링 체계 구축",
      ],
    },
    setupGuide: {
      title: "올라 추가설정 가이드",
      description:
        "사용자가 쇼핑몰 판매자센터에서 올라 추가계정을 직접 설정하도록 화면 옆에서 단계별로 안내하는 확장 프로그램입니다. 확장과 어드민의 설계부터 스토어 출시까지 프론트엔드를 단독으로 맡았습니다.",
      stack: ["WXT", "React", "TypeScript", "Zod", "Storybook"],
      categories: [
        {
          title: "심사 없이 화면을 바꾸는 스키마 드리븐 구조 설계",
          details: [
            {
              text: "외부 서비스가 바뀔 때마다 확장 프로그램의 화면도 함께 바뀌어야 했습니다. 하지만 문구 하나만 고쳐도 웹스토어 심사를 다시 받아야 했기에, 변화에 제때 대응하기 어려웠습니다.",
            },
            {
              text: "그래서 [B]자주 바뀔 수 있는 화면들은 서버 데이터로 관리하는[/B] 스키마 드리븐 구조를 [L:https://codefug.github.io/posts/2026-12-18]설계[/L]했습니다.",
            },
            {
              text: "결과적으로 화면을 고칠 때 대부분 [B]웹스토어 심사를 기다리지 않게 되었고[/B], 외부 서비스가 예고 없이 바뀌어도 그날 바로 대응할 수 있게 되었습니다.",
            },
          ],
        },
        {
          title: "누가 고쳐도 안전한 어드민 편집 환경 설계",
          details: [
            {
              text: "콘텐츠를 고치려면 개발자가 데이터를 직접 넣어야 했기에, 운영자는 매번 개발자를 기다려야 했습니다. 작은 실수 하나로 사용자가 오류 화면을 볼 수 있었지만, 저장 전에 확인할 방법도 없었습니다.",
            },
            {
              text: "그래서 운영자가 자유롭게 고치면서도 실수는 시스템이 막을 수 있는 구조를 설계했습니다. 고치는 일은 [B]AI 스킬[/B]에 맡기고, 운영자는 미리보기와 바뀐 줄만 확인합니다. 미리보기와 저장 전 검사에는 [B]관련 요소들을 사내 패키지로 분리하여 사용자 화면과 같은 컴포넌트와 Zod 스키마[/B]를 써서, 실제 화면과 어긋나지 않게 작업했습니다.",
            },
            {
              text: "이제 운영자가 [B]개발자를 기다리지 않고[/B] [L:https://codefug.github.io/posts/2026-12-20]어드민에서 사용자가 볼 화면을 확인하며 직접 고칠 수 있게[/L] 되어 운영 편의성이 개선되었습니다.",
            },
          ],
        },
      ],
    },
    allraAdmin: {
      title: "올라 어드민",
      description:
        "운영팀이 사용자의 계약, 지급, 회수를 관리하는 화면입니다. PHP로 만든 이전 어드민의 화면을 Next.js 모노레포로 옮기고 새 화면을 더했습니다.",
      stack: [
        "Next.js",
        "TypeScript",
        "Turborepo",
        "TanStack Query",
        "TanStack Table",
        "MSW",
        "Storybook",
      ],
      tasks: [
        "[L:https://allra.co.kr/blogs/265]업계 최초 ISMS 인증[/L] 프론트엔드 대응",
        "회수 관리 시스템 신규 구축",
        "운영팀이 배포 없이 직접 고치는 콘텐츠 편집 시스템 개발",
        "백엔드 없이 개발하고 리뷰하는 MSW, 스토리북 환경 구축",
      ],
    },
    documentAi: {
      title: "Document AI",
      description:
        "AI가 보고서를 분석하는 문서 분석 솔루션으로, 설계부터 고객사 온프레미스 배포까지 프론트엔드를 단독으로 맡았습니다.",
      stack: ["Next.js", "TypeScript", "PDF.js", "Docker"],
      categories: [
        {
          details: [
            {
              text: "기존 라이브러리로는 필요한 사용성을 낼 수 없었기에 [B]PDF.js로 뷰어를 직접 만들었습니다[/B]. 무거운 작업은 Web Worker로 분리해, 설령 큰 파일을 열더라도 화면이 멈추지 않게 했습니다.",
            },
            {
              text: "코드 스플리팅으로 초기 번들을 [B]74%[/B] 줄여 첫 화면을 가볍게 하고, 멀티 스테이지 빌드로 Docker 이미지를 [B]10분의 1 이하로(91%)[/B] 줄여 고객사 온프레미스 배포도 가볍게 했습니다.",
            },
          ],
        },
      ],
    },
    digitalFinance: {
      title: "Digital Finance",
      description:
        "삼일 내외부 서비스와 고객사를 한곳에서 관리하는 통합 포털로, 진행 중이던 프로젝트를 인수해 프론트엔드를 단독으로 맡아 프로덕션에 배포했습니다.",
      stack: ["React", "Vite", "TypeScript", "TanStack Query", "Docker"],
      categories: [
        {
          details: [
            {
              text: "기존 라이브러리가 사내 보안 정책(CSP)에 걸려 사용할 수 없었기에 정책을 지키는 라이브러리로 교체했습니다. 부족한 기능은 [B]모듈로 직접 만들어[/B], 기존 사용성을 유지하면서도 보안 정책을 통과했습니다.",
            },
            {
              text: "유지보수가 중단된 CRA를 Vite로 옮겨 번들을 [B]절반 이하로(58%)[/B] 줄였습니다.",
            },
          ],
        },
      ],
    },
    samilDevKit: {
      title: "SamilDevKit",
      description:
        "PwC 제품 전반에서 쓰는 사내 디자인 시스템으로, 프론트엔드팀과 함께 v1을 배포했습니다.",
      stack: ["Next.js", "TypeScript", "Storybook", "cva"],
      categories: [
        {
          details: [
            {
              text: "컴포넌트마다 조건문으로 조합하던 variant 분기를 [B]cva 기반 타입세이프 패턴[/B]으로 바꾸자고 제안해 팀 컨벤션으로 정착시켰습니다. 결과적으로 없는 조합은 컴파일 단계에서 걸러지고, 리뷰에서 반복되던 지적도 사라졌습니다.",
            },
          ],
        },
      ],
    },
  } satisfies Record<string, ResumeProject>,
};

export type ResumeProjectKey = keyof typeof RESUME.projects;
export type CompanyKey = keyof typeof RESUME.workExperience.items;

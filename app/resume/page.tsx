import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import KnowledgeSharing from "@/components/resume/knowledge-sharing";
import OpenSource from "@/components/resume/open-source";
import ResumeHeader from "@/components/resume/resume-header";
import { KeepTogether, ResumePage } from "@/components/resume/resume-page";
import ResumeProjectCard from "@/components/resume/resume-project-card";
import SideProjects from "@/components/resume/side-projects";
import TitledList from "@/components/resume/titled-list";
import WorkExperienceSection, {
  CompanySection,
  TeamSection,
} from "@/components/resume/work-experience";
import { StructuredData } from "@/components/seo/structured-data";
import {
  createAlternateLinks,
  createProfilePageStructuredData,
  defaultOpenGraph,
} from "@/components/seo/utils";
import { PATH } from "@/constants/path";
import { SITE_URL } from "@/constants/site";
import { RESUME } from "@/content/resume";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = RESUME;
  return {
    title: meta.title,
    description: meta.description,
    // 링크로 전달하는 문서라 검색 인덱싱을 막는다. sitemap 제외와 짝이다.
    robots: { index: false, follow: false },
    alternates: createAlternateLinks(PATH.RESUME),
    openGraph: {
      ...defaultOpenGraph,
      type: "profile",
      title: meta.title,
      description: meta.description,
      url: `${SITE_URL}${PATH.RESUME}`,
    },
  };
}

/**
 * 페이지별 본문 배율. A4 한 장을 채우도록 쪽마다 따로 맞춘다.
 * 글자 크기 차이가 눈에 띄지 않도록 5% 안에서만 조정한다.
 */
const PAGE_SCALE = { 1: 0.95, 2: 1, 3: 1 } as const;

export default function Page() {
  return (
    <>
      <StructuredData jsonLd={createProfilePageStructuredData(PATH.RESUME)} />
      {/* 이 페이지에는 헤더가 없다. 홈 화면에 설치한 앱에는 주소창과 뒤로 가기 버튼도 없어 그때만 나갈 길을 보인다. */}
      <Link
        href={PATH.HOME}
        className="press sticky left-0 hidden h-11 w-fit items-center gap-2 px-4 font-medium text-muted-foreground text-sm print:hidden! [@media(display-mode:standalone)]:inline-flex"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        블로그로 가기
      </Link>
      {/* ResumePage 하나가 인쇄 A4 한 장이다. 좁은 화면에서는 축소하지 않고 가로 스크롤로 넘긴다. */}
      <div className="flex w-fit min-w-full flex-col items-center gap-8 px-4 py-8 print:w-auto print:min-w-0 print:gap-0 print:p-0">
        <ResumePage pageNumber={1} pageCount={3} scale={PAGE_SCALE[1]}>
          <ResumeHeader className="mb-5" />

          <WorkExperienceSection>
            <div>
              <CompanySection companyKey="allra" />
              <TeamSection companyKey="allra">
                <KeepTogether className="mt-3">
                  <ResumeProjectCard projectKey="allra" />
                </KeepTogether>
              </TeamSection>
            </div>
          </WorkExperienceSection>
        </ResumePage>

        <ResumePage pageNumber={2} pageCount={3} scale={PAGE_SCALE[2]}>
          <WorkExperienceSection hideHeading className="space-y-10">
            <KeepTogether>
              <ResumeProjectCard projectKey="setupGuide" />
            </KeepTogether>
            <KeepTogether>
              <ResumeProjectCard projectKey="designQa" />
            </KeepTogether>
            <KeepTogether>
              <ResumeProjectCard projectKey="allraAiAnalysis" />
            </KeepTogether>
            <KeepTogether>
              <ResumeProjectCard projectKey="allraAdmin" />
            </KeepTogether>
          </WorkExperienceSection>
        </ResumePage>

        <ResumePage pageNumber={3} pageCount={3} scale={PAGE_SCALE[3]}>
          <WorkExperienceSection hideHeading>
            {/* 이전 회사는 짧게: 프로젝트마다 결과 한두 줄만 둔다. */}
            <div>
              <CompanySection companyKey="pwc" />
              <TeamSection companyKey="pwc">
                <KeepTogether>
                  <ResumeProjectCard projectKey="documentAi" />
                </KeepTogether>
              </TeamSection>
            </div>
            <KeepTogether>
              <ResumeProjectCard projectKey="digitalFinance" />
            </KeepTogether>
            <KeepTogether>
              <ResumeProjectCard projectKey="samilDevKit" />
            </KeepTogether>
          </WorkExperienceSection>
          <KeepTogether className="mt-4">
            <SideProjects />
          </KeepTogether>
          <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-3">
            <KeepTogether>
              <OpenSource />
            </KeepTogether>
            <KeepTogether>
              <KnowledgeSharing />
            </KeepTogether>
            <KeepTogether>
              <TitledList {...RESUME.education} />
            </KeepTogether>
            <KeepTogether>
              <TitledList {...RESUME.certification} />
            </KeepTogether>
          </div>
        </ResumePage>
      </div>
    </>
  );
}

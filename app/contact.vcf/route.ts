import VCard from "vcard-creator";
import {
  AUTHOR_NAME,
  AUTHOR_ROLE,
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  SITE_URL,
} from "@/constants/site";

export const dynamic = "force-static";

/** 휴대폰 연락처에 저장하는 명함 파일. 전화번호는 공개하지 않는다. */
export function GET() {
  const card = new VCard()
    // 이름을 먼저 적지 않으면 "승현 이"처럼 서양식 순서로 만든다.
    .addFullName(AUTHOR_NAME)
    .addName({
      familyName: AUTHOR_NAME.slice(0, 1),
      givenName: AUTHOR_NAME.slice(1),
    })
    .addJobTitle(AUTHOR_ROLE)
    .addEmail({ address: CONTACT_EMAIL });
  for (const url of [SITE_URL, LINKEDIN_URL, GITHUB_URL]) {
    card.addUrl({ url });
  }

  return new Response(card.toString(), {
    headers: { "Content-Type": "text/vcard; charset=utf-8" },
  });
}

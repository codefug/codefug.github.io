import { preload } from "react-dom";
import { FortuneCookie } from "@/components/play/fortune-cookie";
import { createPlayMetadata, PlayPage } from "@/components/play/play-page";
import { IMAGE } from "@/constants/image";
import { PLAY } from "@/constants/play";

export const metadata = createPlayMetadata(PLAY.fortuneCookie);

export default function Page() {
  // 접시는 오늘 날짜를 안 뒤에 그린다. 그림은 날짜와 상관없으니 HTML을 읽을 때 받기 시작한다.
  preload(IMAGE.PLAY(PLAY.fortuneCookie.image), { as: "image" });

  return (
    <PlayPage item={PLAY.fortuneCookie}>
      <FortuneCookie />
    </PlayPage>
  );
}

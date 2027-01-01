import { LadderGame } from "@/components/play/ladder-game";
import { createPlayMetadata, PlayPage } from "@/components/play/play-page";
import { PLAY } from "@/constants/play";

export const metadata = createPlayMetadata(PLAY.ladder);

export default function Page() {
  return (
    <PlayPage item={PLAY.ladder}>
      <LadderGame />
    </PlayPage>
  );
}

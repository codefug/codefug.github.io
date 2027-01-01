import { MarbleGame } from "@/components/play/marble-game";
import { createPlayMetadata, PlayPage } from "@/components/play/play-page";
import { PLAY } from "@/constants/play";

export const metadata = createPlayMetadata(PLAY.marbles);

export default function Page() {
  return (
    <PlayPage item={PLAY.marbles} className="max-w-3xl">
      <MarbleGame />
    </PlayPage>
  );
}

import { createPlayMetadata, PlayPage } from "@/components/play/play-page";
import { RouletteGame } from "@/components/play/roulette-game";
import { PLAY } from "@/constants/play";

export const metadata = createPlayMetadata(PLAY.roulette);

export default function Page() {
  return (
    <PlayPage item={PLAY.roulette} className="max-w-3xl">
      <RouletteGame />
    </PlayPage>
  );
}

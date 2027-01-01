import { showToast } from "@/components/ui/toast";
import { MEDIA_QUERY } from "@/constants/media-query";

/** 공유 창을 그냥 닫았거나, 이미 떠 있는데 또 눌렀다. */
const IGNORED = ["AbortError", "InvalidStateError"];

/** 휴대폰에서는 공유 창을 열고, 나머지에서는 주소를 복사한다. */
export async function shareLink(data: { title: string; url: string }) {
  const isTouch = window.matchMedia(MEDIA_QUERY.TOUCH).matches;
  if (isTouch && navigator.share) {
    try {
      await navigator.share(data);
      return;
    } catch (reason) {
      if (reason instanceof DOMException && IGNORED.includes(reason.name)) {
        return;
      }
      // 앱 안의 브라우저처럼 창을 열지 못하는 곳이다. 복사라도 한다.
    }
  }

  try {
    await navigator.clipboard.writeText(data.url);
    showToast("링크를 복사했습니다.");
  } catch {
    showToast("복사하지 못했습니다. 주소창의 주소를 보내 주세요.");
  }
}

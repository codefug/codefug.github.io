import { QRCodeSVG } from "qrcode.react";
import { cn } from "@/lib/utils";

/** 다크 모드에서도 흰 바탕에 짙은 색이어야 카메라가 읽는다. */
export function QrCode({
  url,
  label,
  className,
}: {
  url: string;
  label: string;
  className?: string;
}) {
  return (
    <QRCodeSVG
      value={url}
      level="M"
      // 규격이 권하는 둘레 여백(칸). 이보다 좁으면 읽지 못하는 카메라가 있다.
      marginSize={4}
      bgColor="#ffffff"
      fgColor="var(--color-ink)"
      aria-label={label}
      // 라이브러리가 height="128"을 붙인다. 풀어 두지 않으면 폭을 넓혀도 QR은 128px로 남는다.
      className={cn("h-auto", className)}
    />
  );
}

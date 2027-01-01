"use client";

import { Maximize2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { playEffect } from "@/components/seasonal/play-effect";
import {
  LazyBottomSheet,
  preloadBottomSheet,
} from "@/components/ui/lazy-bottom-sheet";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { IMAGE, IMAGE_SIZE } from "@/constants/image";
import { URL_HASH } from "@/constants/path";
import {
  AUTHOR_NAME,
  AUTHOR_ROLE,
  displayUrl,
  GITHUB_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
} from "@/constants/site";
import { useTilt } from "@/hooks/use-tilt";
import { useUrlHash } from "@/hooks/use-url-hash";
import { QrCode } from "./qr-code";
import { useWakeLock } from "./use-wake-lock";

/** QR에 담을 수 있는 주소. 첫 번째가 처음에 보인다. */
const QR_TARGETS = [
  { label: "LinkedIn", url: LINKEDIN_URL },
  { label: "Instagram", url: INSTAGRAM_URL },
  { label: "GitHub", url: GITHUB_URL },
];

const MAX_TILT_DEG = 7;

/** 만난 자리에서 보여 주는 명함. 상대가 카메라로 찍으면 고른 주소가 열린다. */
export function NameCard() {
  const [index, setIndex] = useState(0);
  const isQrHash = useUrlHash() === URL_HASH.QR;
  // 주소가 #qr로 끝나면 열린 채로 시작하고, 한 번 여닫은 뒤에는 누른 대로 따른다.
  const [toggled, setToggled] = useState<boolean>();
  const isLarge = toggled ?? isQrHash;
  const tilt = useTilt(MAX_TILT_DEG);
  const target = QR_TARGETS[index];
  const picker = {
    label: "QR에 담을 주소",
    options: QR_TARGETS.map(({ label }) => ({ value: label, label })),
    value: target.label,
    onChange: (label: string) =>
      setIndex(QR_TARGETS.findIndex((item) => item.label === label)),
  };

  useWakeLock(isLarge);

  return (
    <div className="card-stage mx-auto w-full max-w-80" {...tilt}>
      <div className="name-card relative rounded-3xl bg-brand p-5 text-white shadow-brand/25 shadow-xl">
        <button
          type="button"
          onClick={() => playEffect({ kind: "confetti" })}
          aria-label="인사하기"
          className="press absolute -top-5 -right-3 size-20 cursor-pointer"
        >
          <Image
            src={IMAGE.SEASONAL("waving-hand")}
            alt=""
            {...IMAGE_SIZE.FIGURE}
            loading="eager"
            className="waving-hand size-full"
          />
        </button>

        <div className="flex items-center gap-3">
          <Image
            src={IMAGE.PROFILE}
            alt=""
            width={48}
            height={48}
            loading="eager"
            className="size-12 rounded-full object-cover ring-2 ring-white/40"
          />
          <div>
            <p className="font-bold text-lg leading-tight">{AUTHOR_NAME}</p>
            <p className="mt-0.5 text-sm text-white/80">{AUTHOR_ROLE}</p>
          </div>
        </div>

        <button
          type="button"
          {...preloadBottomSheet}
          onClick={() => setToggled(true)}
          aria-label={`${target.label} QR 크게 보기`}
          aria-haspopup="dialog"
          className="press relative mt-5 block w-full cursor-pointer overflow-hidden rounded-2xl bg-white p-2"
        >
          {/* 주소를 바꾸면 카드가 뒤집히듯 새 QR로 넘어간다. */}
          <QrCode
            key={index}
            url={target.url}
            label={`${target.label} QR 코드`}
            className="qr-turn block w-full"
          />
          <Maximize2
            className="absolute right-3 bottom-3 size-4 text-ink/40"
            aria-hidden="true"
          />
        </button>

        <SegmentedControl
          {...picker}
          className="mt-4 bg-black/20 text-white/80"
          thumbClassName="bg-white"
          selectedClassName="text-ink"
        />
      </div>

      <LazyBottomSheet
        isOpen={isLarge}
        onClose={() => setToggled(false)}
        title={`${AUTHOR_NAME} ${target.label}`}
        description="카메라로 찍으면 열립니다."
      >
        <QrCode
          url={target.url}
          label={`${target.label} QR 코드`}
          className="mx-auto block w-full max-w-[min(100%,56dvh)] rounded-2xl"
        />
        <p className="mt-3 truncate text-center text-muted-foreground text-sm">
          {displayUrl(target.url).replace(/^www\.|\/$/g, "")}
        </p>
        <SegmentedControl {...picker} className="mt-5" />
      </LazyBottomSheet>
    </div>
  );
}

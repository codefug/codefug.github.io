"use client";

import { Plus, X } from "lucide-react";
import { useMemo, useState } from "react";
import { MAX_ENTRY_LENGTH } from "@/constants/play";
import { setUrlHash, useUrlHash } from "@/hooks/use-url-hash";
import {
  createSeed,
  decodePlan,
  encodePlan,
  type LadderPlan,
  MAX_PLAYERS,
  MIN_PLAYERS,
} from "@/lib/ladder";
import { EntryInput } from "./entry-input";
import { LadderBoard } from "./ladder-board";
import { PlayButton } from "./play-button";

const DEFAULT_PRIZE = "꽝";
const defaultName = (index: number) => `${index + 1}번`;

/** 만든 사다리는 주소의 # 뒤에만 있다. 서버에는 아무것도 보내지 않는다. */
export function LadderGame() {
  const urlHash = useUrlHash();
  const [hash, setHash] = useState("");
  const urlPlan = useMemo(() => decodePlan(urlHash), [urlHash]);
  // "본문으로 건너뛰기"처럼 사다리가 아닌 #이 붙어도 보던 사다리를 그대로 둔다.
  if (hash !== urlHash && (urlPlan || urlHash === "")) setHash(urlHash);
  const plan = useMemo(() => decodePlan(hash), [hash]);
  // 만든 뒤 뒤로 와도 적어 둔 이름이 남게 한다.
  const [draft, setDraft] = useState<Row[]>(INITIAL_ROWS);

  if (!plan) {
    return (
      <LadderSetup
        rows={draft}
        onChange={setDraft}
        onCreate={() => setUrlHash(encodePlan(toPlan(draft)))}
      />
    );
  }

  return (
    <LadderBoard
      key={hash}
      plan={plan}
      hash={hash}
      onShuffle={() =>
        setUrlHash(encodePlan({ ...plan, seed: createSeed() }), {
          replace: true,
        })
      }
      onEdit={() => {
        setDraft(toRows(plan));
        setUrlHash("");
      }}
    />
  );
}

type Row = { id: number; name: string; prize: string };

let nextId = 0;
const createRow = (name = "", prize = ""): Row => ({
  id: nextId++,
  name,
  prize,
});

const INITIAL_ROWS: Row[] = [
  createRow("", "당첨"),
  createRow(),
  createRow(),
  createRow(),
];

function toPlan(rows: Row[]): LadderPlan {
  return {
    seed: createSeed(),
    names: rows.map(({ name }, i) => name.trim() || defaultName(i)),
    prizes: rows.map(({ prize }) => prize.trim() || DEFAULT_PRIZE),
  };
}

function toRows({ names, prizes }: LadderPlan): Row[] {
  return names.map((name, i) =>
    createRow(
      name === defaultName(i) ? "" : name,
      prizes[i] === DEFAULT_PRIZE ? "" : prizes[i],
    ),
  );
}

function LadderSetup({
  rows,
  onChange,
  onCreate,
}: {
  rows: Row[];
  onChange: (rows: Row[]) => void;
  onCreate: () => void;
}) {
  const update = (id: number, values: Partial<Row>) =>
    onChange(rows.map((row) => (row.id === id ? { ...row, ...values } : row)));

  return (
    <div>
      <fieldset className="space-y-2">
        <legend className="sr-only">참가자와 결과</legend>
        <div
          aria-hidden="true"
          className="grid grid-cols-[1fr_1fr_2.75rem] gap-2 px-1 font-medium text-muted-foreground text-sm"
        >
          <span>참가자</span>
          <span>결과</span>
        </div>
        {rows.map((row, i) => (
          <div
            key={row.id}
            className="grid grid-cols-[1fr_1fr_2.75rem] items-center gap-2"
          >
            <EntryInput
              value={row.name}
              onChange={(event) => update(row.id, { name: event.target.value })}
              placeholder={defaultName(i)}
              maxLength={MAX_ENTRY_LENGTH}
              aria-label={`참가자 ${i + 1}`}
            />
            <EntryInput
              value={row.prize}
              onChange={(event) =>
                update(row.id, { prize: event.target.value })
              }
              placeholder={DEFAULT_PRIZE}
              maxLength={MAX_ENTRY_LENGTH}
              aria-label={`결과 ${i + 1}`}
            />
            <button
              type="button"
              onClick={() => onChange(rows.filter(({ id }) => id !== row.id))}
              disabled={rows.length <= MIN_PLAYERS}
              aria-label={`${i + 1}번째 줄 빼기`}
              className="press flex size-11 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground disabled:invisible"
            >
              <X className="size-4.5" aria-hidden="true" />
            </button>
          </div>
        ))}
      </fieldset>
      <button
        type="button"
        onClick={() => onChange([...rows, createRow()])}
        disabled={rows.length >= MAX_PLAYERS}
        className="press mt-2 flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl font-medium text-primary hover:bg-primary/8 disabled:cursor-default disabled:text-muted-foreground"
      >
        {rows.length >= MAX_PLAYERS ? (
          `${MAX_PLAYERS}명까지 할 수 있습니다`
        ) : (
          <>
            <Plus className="size-4.5" aria-hidden="true" />한 명 더
          </>
        )}
      </button>
      {/* 사람이 많아 칸이 길어져도 다음 할 일이 늘 보이게 화면 아래에 붙여 둔다.
          그림자는 화면 배율이 1.5배일 때 아래 끝에 비치는 선을 덮는다. */}
      <div className="sticky bottom-0 z-10 -mx-4 mt-2 bg-background shadow-[0_2px_0_hsl(var(--background))] px-4 pt-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <PlayButton onClick={onCreate}>사다리 만들기</PlayButton>
      </div>
      <p className="text-center text-muted-foreground text-sm">
        적은 내용은 만든 링크에만 담기고 서버에 남지 않습니다.
      </p>
    </div>
  );
}

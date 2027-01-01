import { type ReactNode, useId } from "react";
import { cn } from "@/lib/utils";

type Option<T extends string> = { value: T; label: ReactNode };

/**
 * 두세 개 중 하나를 고르는 자리. 고른 칸의 판이 미끄러져 간다.
 * 방향키로 옮기고 "3개 중 2번째"라고 읽어 주는 일은 라디오 버튼이 한다.
 */
export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
  thumbClassName = "bg-card shadow-sm",
  selectedClassName = "text-foreground",
}: {
  /** 화면에는 보이지 않고 읽어 주기만 하는 이름. */
  label: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  thumbClassName?: string;
  selectedClassName?: string;
}) {
  const name = useId();
  const index = options.findIndex((option) => option.value === value);

  return (
    <fieldset
      className={cn(
        "relative grid auto-cols-fr grid-flow-col rounded-xl bg-muted p-1 text-muted-foreground",
        className,
      )}
    >
      <legend className="sr-only">{label}</legend>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-y-1 left-1 rounded-lg transition-[translate] duration-250 ease-out motion-reduce:transition-none",
          thumbClassName,
        )}
        style={{
          width: `calc((100% - 0.5rem) / ${options.length})`,
          translate: `${index * 100}%`,
        }}
      />
      {options.map((option) => (
        <label
          key={option.value}
          className={cn(
            "press relative flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-lg pointer-coarse:h-11 pointer-coarse:min-w-11 px-2 font-medium text-sm has-focus-visible:outline-2 has-focus-visible:outline-current",
            option.value === value ? selectedClassName : "hover:opacity-100",
          )}
        >
          <input
            type="radio"
            name={name}
            checked={option.value === value}
            onChange={() => onChange(option.value)}
            className="sr-only"
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}

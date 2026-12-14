import { Check, Palette, Star, Type } from "lucide-react";
import { getTheme } from "@/appearance/catalog";
import { getFont } from "@/appearance/fonts";
import type { PaletteView } from "@/appearance/store";
import { cn } from "@/utils/cn";
import ThemeBubbles from "./ThemeBubbles";

/** Presentational pieces of the command line: row contents and key hints. */

export interface Row {
  id: string;
  label: string;
  onHighlight(): void;
  onChoose(): void;
}

export const ROOT_ENTRIES = [
  { id: "theme", label: "theme...", Icon: Palette },
  { id: "font", label: "font family...", Icon: Type },
] as const;

export const HINTS_ID = "command-hints";

interface RowBodyProps {
  view: PaletteView;
  row: Row;
  current: boolean;
  favorite: boolean;
  onStar(): void;
}

export function RowBody({
  view,
  row,
  current,
  favorite,
  onStar,
}: RowBodyProps) {
  if (view === "root") {
    const Icon = ROOT_ENTRIES.find((e) => e.id === row.id)?.Icon ?? Palette;
    return (
      <>
        <Icon className="size-[1em] shrink-0" />
        <span className="min-w-0 flex-1 truncate">{row.label}</span>
      </>
    );
  }

  const check = (
    <span className="grid size-[1em] shrink-0 place-items-center">
      {current && (
        <Check
          data-testid="current-value"
          role="img"
          aria-label="current"
          className="size-[1em]"
        />
      )}
    </span>
  );

  if (view === "font") {
    const cssVar = getFont(row.id)?.cssVar;
    return (
      <>
        {check}
        <span
          className="min-w-0 flex-1 truncate"
          style={{ fontFamily: `var(${cssVar}), monospace` }}
        >
          {row.label}
        </span>
      </>
    );
  }

  const theme = getTheme(row.id);
  return (
    <>
      {check}
      <span className="min-w-0 flex-1 truncate">{row.label}</span>
      {theme && <ThemeBubbles theme={theme} />}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={(e) => {
          e.stopPropagation(); // starring never commits or closes
          onStar();
        }}
        className={cn(
          "-mr-(--space-2xs) grid h-(--tap) w-8 shrink-0 cursor-pointer place-items-center transition-opacity duration-(--dur-fast) hover:opacity-100",
          favorite ? "opacity-100" : "opacity-45",
        )}
      >
        <Star
          className={cn("size-[1em]", favorite && "fill-current")}
          aria-hidden="true"
        />
      </button>
    </>
  );
}

/** Visible key legend (hidden from AT) plus an equivalent sentence for the input. */
export function KeyHints({ view }: Readonly<{ view: PaletteView }>) {
  const hints = [
    ["↑↓", "navigate"],
    ["enter", "select"],
    ...(view === "theme" ? [["shift+enter", "favourite"]] : []),
    ["esc", "close"],
  ];
  return (
    <>
      <p
        aria-hidden="true"
        className="flex flex-wrap gap-x-[1ch] gap-y-0.5 border-t border-surface1 px-(--space-s) py-(--space-2xs) text-step--2 text-text-muted"
      >
        {hints.map(([key, action], i) => (
          <span key={key} className="whitespace-nowrap">
            <span className="text-subtext0">{key}</span> {action}
            {i < hints.length - 1 && " ·"}
          </span>
        ))}
      </p>
      <span id={HINTS_ID} className="sr-only">
        {view === "theme"
          ? "Arrow keys navigate, Enter selects, Shift+Enter toggles favourite, Escape closes."
          : "Arrow keys navigate, Enter selects, Escape closes."}
      </span>
    </>
  );
}

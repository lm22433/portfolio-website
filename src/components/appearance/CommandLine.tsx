"use client";

import { Check, Palette, Star, Type } from "lucide-react";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { getTheme, labelFromId, THEMES } from "@/appearance/catalog";
import { FONTS, getFont } from "@/appearance/fonts";
import { matchesQuery, orderThemes } from "@/appearance/search";
import {
  clearPreview,
  closePalette,
  type PaletteView,
  previewFont,
  previewTheme,
  setFont,
  setPaletteView,
  setTheme,
  toggleFavorite,
} from "@/appearance/store";
import {
  useFavorites,
  useFontId,
  usePaletteView,
  useThemeId,
} from "@/hooks/useAppearance";
import { cn } from "@/utils/cn";
import ThemeBubbles from "./ThemeBubbles";

interface Row {
  id: string;
  label: string;
  onHighlight(): void;
  onChoose(): void;
}

const LISTBOX_ID = "command-listbox";

const PLACEHOLDER: Record<PaletteView, string> = {
  root: "Search...",
  theme: "Search themes...",
  font: "Search fonts...",
};

const ROOT_ENTRIES = [
  { id: "theme", label: "theme...", Icon: Palette },
  { id: "font", label: "font family...", Icon: Type },
] as const;

const noop = () => {};

const optionId = (view: PaletteView, id: string) => `cmd-${view}-${id}`;

function rowIdFrom(target: EventTarget): string | undefined {
  if (!(target instanceof Element)) return undefined;
  return target.closest<HTMLElement>('[role="option"]')?.dataset.rowId;
}

/** Monkeytype-style command line; the appearance store drives it. */
export default function CommandLine() {
  const view = usePaletteView();
  const themeId = useThemeId();
  const fontId = useFontId();
  const favorites = useFavorites();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const open = view !== null;

  // Keep the last view rendered while the dialog fades out.
  const [shown, setShown] = useState<PaletteView>("root");
  const [prevView, setPrevView] = useState<PaletteView | null>(null);
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState<string | null>(null);

  // Entering a view (opening counts): empty query, current value highlighted.
  if (view !== prevView) {
    setPrevView(view);
    if (view !== null) {
      setShown(view);
      setQuery("");
      setHighlight(
        view === "theme" ? themeId : view === "font" ? fontId : "theme",
      );
    }
  }

  // Store drives the native dialog; previews are cleared on every view entry.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (view === null) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
    clearPreview();
    inputRef.current?.focus();
    dialog
      .querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [view]);

  const commit = (apply: () => void) => {
    apply();
    dialogRef.current?.close();
  };

  const buildRows = (q: string): Row[] => {
    if (shown === "theme") {
      return orderThemes(THEMES, favorites, q).map((t) => ({
        id: t.id,
        label: labelFromId(t.id),
        onHighlight: () => previewTheme(t.id),
        onChoose: () => commit(() => setTheme(t.id)),
      }));
    }
    if (shown === "font") {
      return FONTS.filter((f) => matchesQuery(labelFromId(f.id), q)).map(
        (f) => ({
          id: f.id,
          label: labelFromId(f.id),
          onHighlight: () => previewFont(f.id),
          onChoose: () => commit(() => setFont(f.id)),
        }),
      );
    }
    return ROOT_ENTRIES.filter((e) => matchesQuery(e.label, q)).map((e) => ({
      id: e.id,
      label: e.label,
      onHighlight: noop,
      onChoose: () => setPaletteView(e.id),
    }));
  };

  const rows = buildRows(query);
  const index = rows.findIndex((r) => r.id === highlight);
  const active = index >= 0 ? rows[index] : undefined;

  const highlightRow = (row: Row, scroll: boolean) => {
    setHighlight(row.id);
    row.onHighlight();
    if (scroll) {
      document
        .getElementById(optionId(shown, row.id))
        ?.scrollIntoView({ block: "nearest" });
    }
  };

  const move = (delta: number) => {
    if (rows.length === 0) return;
    const next = index < 0 ? 0 : (index + delta + rows.length) % rows.length;
    highlightRow(rows[next], true);
  };

  const onQuery = (q: string) => {
    setQuery(q);
    const [first] = buildRows(q);
    if (first) {
      highlightRow(first, true);
    } else {
      setHighlight(null);
      clearPreview();
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Escape") {
      // Close here rather than via native cancel so jsdom and browsers agree.
      e.preventDefault();
      dialogRef.current?.close();
      return;
    }
    if (e.target !== inputRef.current) return;
    const down = e.key === "ArrowDown" || (e.key === "Tab" && !e.shiftKey);
    const up = e.key === "ArrowUp" || (e.key === "Tab" && e.shiftKey);
    if (down || up) {
      e.preventDefault();
      move(down ? 1 : -1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      active?.onChoose();
    } else if (e.key === "Backspace" && query === "" && shown !== "root") {
      e.preventDefault();
      setPaletteView("root");
    }
  };

  const isCurrent = (id: string) =>
    shown === "theme" ? id === themeId : shown === "font" && id === fontId;

  return (
    <dialog
      ref={dialogRef}
      className="command-line"
      aria-label="Command line"
      onClose={() => {
        // Commits update the committed values first, so this never undoes one.
        clearPreview();
        closePalette();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          dialogRef.current?.close();
          return;
        }
        const id = rowIdFrom(e.target);
        rows.find((r) => r.id === id)?.onChoose();
      }}
      onMouseDown={(e) => {
        // Keep focus in the input when a row or star is pressed.
        if (rowIdFrom(e.target)) e.preventDefault();
      }}
      onPointerMove={(e) => {
        const id = rowIdFrom(e.target);
        const row = rows.find((r) => r.id === id);
        if (row && row.id !== highlight) highlightRow(row, false);
      }}
      onKeyDown={onKeyDown}
    >
      <div className="overflow-hidden rounded-lg border border-surface1 bg-base text-foreground shadow-(--shadow-window)">
        <div className="flex items-center gap-(--space-xs) border-b border-surface1 px-(--space-s)">
          <span aria-hidden="true" className="text-step-1 text-accent">
            {">"}
          </span>
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-label={PLACEHOLDER[shown].replace("...", "")}
            aria-expanded={open}
            aria-controls={LISTBOX_ID}
            aria-autocomplete="list"
            aria-activedescendant={
              active ? optionId(shown, active.id) : undefined
            }
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder={PLACEHOLDER[shown]}
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            className="min-h-(--tap) w-full min-w-0 bg-transparent py-(--space-xs) font-mono text-step-1 text-foreground caret-accent outline-none placeholder:text-text-muted"
          />
        </div>

        <div
          id={LISTBOX_ID}
          role="listbox"
          aria-label={labelFromId(shown)}
          className="max-h-[min(60vh,26rem)] overflow-y-auto overscroll-contain py-(--space-3xs)"
        >
          {rows.map((row) => {
            const selected = row === active;
            return (
              <div
                key={row.id}
                id={optionId(shown, row.id)}
                role="option"
                tabIndex={-1}
                aria-selected={selected}
                data-row-id={row.id}
                className={cn(
                  "flex min-h-(--tap) cursor-pointer items-center gap-(--space-2xs) px-(--space-xs) text-step--1 sm:gap-(--space-xs) sm:px-(--space-s) sm:text-step-0",
                  selected ? "bg-foreground text-crust" : "text-subtext1",
                )}
              >
                <RowBody
                  view={shown}
                  row={row}
                  current={isCurrent(row.id)}
                  favorite={favorites.includes(row.id)}
                  onStar={() => {
                    toggleFavorite(row.id);
                    inputRef.current?.focus();
                  }}
                />
              </div>
            );
          })}
        </div>
        {rows.length === 0 && (
          <p className="flex min-h-(--tap) items-center px-(--space-s) text-step--1 text-text-muted sm:text-step-0">
            nothing found
          </p>
        )}
      </div>
    </dialog>
  );
}

interface RowBodyProps {
  view: PaletteView;
  row: Row;
  current: boolean;
  favorite: boolean;
  onStar(): void;
}

function RowBody({ view, row, current, favorite, onStar }: RowBodyProps) {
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
        aria-label={`favourite ${row.label}`}
        aria-pressed={favorite}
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

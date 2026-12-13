"use client";

import { Palette, Type } from "lucide-react";
import { labelFromId } from "@/appearance/catalog";
import { openPalette } from "@/appearance/store";
import { useFontId, useThemeId } from "@/hooks/useAppearance";

const button =
  "inline-flex min-h-(--tap) cursor-pointer items-center gap-1.5 rounded-md px-(--space-xs) text-step--1 text-text-muted transition-colors duration-(--dur-fast) hover:text-accent";

export function ThemeButton() {
  const id = useThemeId();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => openPalette("theme")}
      className={button}
    >
      <Palette className="size-4" aria-hidden="true" />
      {labelFromId(id)}
    </button>
  );
}

export function FontButton() {
  const id = useFontId();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => openPalette("font")}
      className={button}
    >
      <Type className="size-4" aria-hidden="true" />
      {labelFromId(id)}
    </button>
  );
}

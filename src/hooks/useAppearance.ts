"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_THEME_ID } from "@/appearance/catalog";
import { DEFAULT_FONT_ID } from "@/appearance/fonts";
import {
  getFavorites,
  getFontId,
  getPaletteView,
  getThemeId,
  type PaletteView,
  subscribe,
} from "@/appearance/store";

const EMPTY: readonly string[] = [];

export function useThemeId(): string {
  return useSyncExternalStore(subscribe, getThemeId, () => DEFAULT_THEME_ID);
}

export function useFontId(): string {
  return useSyncExternalStore(subscribe, getFontId, () => DEFAULT_FONT_ID);
}

export function useFavorites(): readonly string[] {
  return useSyncExternalStore(subscribe, getFavorites, () => EMPTY);
}

export function usePaletteView(): PaletteView | null {
  return useSyncExternalStore(subscribe, getPaletteView, () => null);
}

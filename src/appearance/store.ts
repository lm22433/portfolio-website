import { DEFAULT_THEME_ID, getTheme, isThemeId, STORAGE_KEYS } from "./catalog";
import { DEFAULT_FONT_ID, isFontId } from "./fonts";

export type PaletteView = "root" | "theme" | "font";

const EMPTY: readonly string[] = [];

let committedTheme: string | null = null;
let committedFont: string | null = null;
let favorites: readonly string[] | null = null;
let paletteView: PaletteView | null = null;
const listeners = new Set<() => void>();

function root(): HTMLElement | null {
  return typeof document === "undefined" ? null : document.documentElement;
}

function emit(): void {
  for (const l of Array.from(listeners)) l();
}

function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage may be unavailable or full; the in-memory choice still applies.
  }
}

function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function applyTheme(id: string): void {
  const el = root();
  const theme = getTheme(id);
  if (!el || !theme) return;
  el.dataset.theme = id;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme.colors.bg);
}

function applyFont(id: string): void {
  const el = root();
  if (el) el.dataset.font = id;
}

export function getThemeId(): string {
  if (committedTheme === null) {
    const attr = root()?.dataset.theme;
    committedTheme = isThemeId(attr) ? attr : DEFAULT_THEME_ID;
  }
  return committedTheme;
}

export function getFontId(): string {
  if (committedFont === null) {
    const attr = root()?.dataset.font;
    committedFont = isFontId(attr) ? attr : DEFAULT_FONT_ID;
  }
  return committedFont;
}

export function setTheme(id: string): void {
  if (!isThemeId(id)) return;
  committedTheme = id;
  applyTheme(id);
  writeStorage(STORAGE_KEYS.theme, id);
  emit();
}

export function setFont(id: string): void {
  if (!isFontId(id)) return;
  committedFont = id;
  applyFont(id);
  writeStorage(STORAGE_KEYS.font, id);
  emit();
}

export function previewTheme(id: string): void {
  if (!isThemeId(id)) return;
  getThemeId();
  applyTheme(id);
}

export function previewFont(id: string): void {
  if (!isFontId(id)) return;
  getFontId();
  applyFont(id);
}

export function clearPreview(): void {
  applyTheme(getThemeId());
  applyFont(getFontId());
}

function loadFavorites(): readonly string[] {
  const raw = readStorage(STORAGE_KEYS.favorites);
  if (!raw) return EMPTY;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY;
    const ids = parsed.filter(isThemeId);
    return ids.length ? ids : EMPTY;
  } catch {
    return EMPTY;
  }
}

export function getFavorites(): readonly string[] {
  if (favorites === null) favorites = loadFavorites();
  return favorites;
}

export function toggleFavorite(id: string): void {
  if (!isThemeId(id)) return;
  const current = getFavorites();
  favorites = current.includes(id)
    ? current.filter((f) => f !== id)
    : [...current, id];
  writeStorage(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  emit();
}

export function getPaletteView(): PaletteView | null {
  return paletteView;
}

export function setPaletteView(view: PaletteView): void {
  paletteView = view;
  emit();
}

export function openPalette(view: PaletteView = "root"): void {
  setPaletteView(view);
}

export function closePalette(): void {
  paletteView = null;
  emit();
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function __resetForTests(): void {
  committedTheme = null;
  committedFont = null;
  favorites = null;
  paletteView = null;
  listeners.clear();
}

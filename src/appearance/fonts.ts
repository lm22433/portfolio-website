import type { FontFamily } from "./types";

export const FONTS: readonly FontFamily[] = [
  { id: "iosevka", cssVar: "--font-iosevka" },
  { id: "jetbrains_mono", cssVar: "--font-jetbrains-mono" },
  { id: "maple_mono", cssVar: "--font-maple-mono" },
];

export const DEFAULT_FONT_ID = "jetbrains_mono";

export function getFont(id: string): FontFamily | undefined {
  return FONTS.find((f) => f.id === id);
}

export function isFontId(id: unknown): id is string {
  return typeof id === "string" && FONTS.some((f) => f.id === id);
}

/** Minified stylesheet: `:root` holds the default font, then one block per font. */
export function buildFontStylesheet(
  fonts: readonly FontFamily[],
  defaultId: string,
): string {
  const fallback = fonts.find((f) => f.id === defaultId);
  const root = fallback ? `:root{--font-active:var(${fallback.cssVar})}` : "";
  const blocks = fonts.map(
    (f) => `html[data-font="${f.id}"]{--font-active:var(${f.cssVar})}`,
  );
  return root + blocks.join("");
}

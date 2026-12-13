import { isDark } from "./color";
import { resolveTokens } from "./resolve";
import type { Theme } from "./types";

function declarations(theme: Theme, scheme: "dark" | "light"): string {
  const tokens = Object.entries(resolveTokens(theme))
    .map(([k, v]) => `${k}:${v}`)
    .join(";");
  return `${tokens};color-scheme:${scheme}`;
}

/** Minified stylesheet: `:root` holds the default theme, then one block per theme. */
export function buildThemeStylesheet(
  themes: readonly Theme[],
  defaultId: string,
): string {
  const fallback = themes.find((t) => t.id === defaultId);
  const root = fallback
    ? `:root{${declarations(fallback, isDark(fallback.colors.bg) ? "dark" : "light")}}`
    : "";
  const blocks = themes.map(
    (t) =>
      `html[data-theme="${t.id}"]{${declarations(t, isDark(t.colors.bg) ? "dark" : "light")}}`,
  );
  return root + blocks.join("");
}

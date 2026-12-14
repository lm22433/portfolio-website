import { describe, expect, it } from "vitest";
import { DEFAULT_THEME_ID, THEMES } from "./catalog";
import { buildThemeStylesheet } from "./css";

const css = buildThemeStylesheet(THEMES, DEFAULT_THEME_ID);

describe("buildThemeStylesheet", () => {
  it("emits a block per theme", () => {
    expect(css).toContain('html[data-theme="monokai_pro"]{');
  });

  it("marks light themes with color-scheme:light", () => {
    const block = css
      .split('html[data-theme="catppuccin_latte"]{')[1]
      .split("}")[0];
    expect(block).toContain("color-scheme:light");
  });

  it("emits default tokens in :root", () => {
    const root = css.split(":root{")[1].split("}")[0];
    expect(root).toContain("--background:#181926");
  });
});

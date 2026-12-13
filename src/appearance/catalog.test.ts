import { describe, expect, it } from "vitest";
import { MACCHIATO_TOKENS } from "./__fixtures__/macchiato";
import { DEFAULT_THEME_ID, getTheme, labelFromId, THEMES } from "./catalog";
import { contrastRatio, isDark } from "./color";
import { resolveTokens } from "./resolve";
import type { Theme } from "./types";

describe("theme catalogue", () => {
  it("has unique, snake_case ids", () => {
    const ids = THEMES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(_[a-z0-9]+)*$/);
  });

  it("is sorted by id", () => {
    const ids = THEMES.map((t) => t.id);
    expect(ids).toEqual([...ids].sort());
  });

  it("contains the default theme", () => {
    expect(getTheme(DEFAULT_THEME_ID)).toBeDefined();
  });

  it("has exactly the expected ids", () => {
    expect(THEMES.map((t) => t.id)).toEqual([
      "catppuccin_frappe",
      "catppuccin_latte",
      "catppuccin_macchiato",
      "catppuccin_mocha",
      "monokai_pro",
    ]);
  });

  it("keeps text readable on bg for every theme", () => {
    for (const t of THEMES) {
      expect(contrastRatio(t.colors.text, t.colors.bg)).toBeGreaterThanOrEqual(
        4.5,
      );
    }
  });

  it("has exactly one light theme", () => {
    const light = THEMES.filter((t) => !isDark(t.colors.bg)).map((t) => t.id);
    expect(light).toEqual(["catppuccin_latte"]);
  });

  it("resolves macchiato to the fixture tokens", () => {
    const theme = getTheme("catppuccin_macchiato");
    expect(theme).toBeDefined();
    expect(resolveTokens(theme as Theme)).toEqual(MACCHIATO_TOKENS);
  });

  it("uses only lowercase #rrggbb values", () => {
    for (const t of THEMES) {
      for (const v of [
        ...Object.values(t.colors),
        ...Object.values(t.ramp ?? {}),
      ]) {
        expect(v).toMatch(/^#[0-9a-f]{6}$/);
      }
    }
  });

  it("labels ids", () => {
    expect(labelFromId("catppuccin_mocha")).toBe("catppuccin mocha");
  });
});

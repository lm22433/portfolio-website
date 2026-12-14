import { describe, expect, it } from "vitest";
import { MACCHIATO_THEME, MACCHIATO_TOKENS } from "./__fixtures__/macchiato";
import { contrastRatio, mix } from "./color";
import { resolveTokens } from "./resolve";
import type { Theme } from "./types";

describe("resolveTokens", () => {
  it("reproduces the current macchiato tokens exactly", () => {
    expect(resolveTokens(MACCHIATO_THEME)).toEqual(MACCHIATO_TOKENS);
  });

  it("derives missing ramp steps by mixing bg toward text", () => {
    const theme: Theme = {
      id: "core_only",
      colors: {
        bg: "#000000",
        text: "#ffffff",
        sub: "#aaaaaa",
        main: "#ffcc00",
        secondary: "#ff6699",
        yellow: "#ffcc00",
        green: "#66ff66",
        blue: "#6699ff",
        pink: "#ff6699",
        purple: "#cc99ff",
        orange: "#ff9966",
      },
    };
    expect(resolveTokens(theme)["--ctp-surface0"]).toBe(
      mix("#000000", "#ffffff", 0.17),
    );
  });

  it("raises low-contrast accents to 4.5:1 on a light theme", () => {
    const theme: Theme = {
      id: "light",
      colors: {
        ...MACCHIATO_THEME.colors,
        bg: "#ffffff",
        text: "#222222",
        yellow: "#ffee99",
      },
    };
    const tokens = resolveTokens(theme);
    expect(
      contrastRatio(tokens["--color-yellow"], "#ffffff"),
    ).toBeGreaterThanOrEqual(4.5);
  });
});

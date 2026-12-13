import type { Theme, ThemeTokens } from "../types";

export const MACCHIATO_THEME: Theme = {
  id: "catppuccin_macchiato",
  colors: {
    bg: "#181926",
    text: "#cad3f5",
    sub: "#939ab7",
    main: "#eed49f",
    secondary: "#ed8796",
    yellow: "#eed49f",
    green: "#a6da95",
    blue: "#8aadf4",
    pink: "#ed8796",
    purple: "#c6a0f6",
    orange: "#f5a97f",
  },
  ramp: {
    mantle: "#1e2030",
    base: "#24273a",
    surface0: "#363a4f",
    surface1: "#494d64",
    surface2: "#5b6078",
    overlay1: "#8087a2",
    subtext0: "#a5adcb",
    subtext1: "#b8c0e0",
  },
};

/** Colour tokens in the `:root` block of globals.css (excluding `--ring`). */
export const MACCHIATO_TOKENS: ThemeTokens = {
  "--background": "#181926",
  "--foreground": "#cad3f5",
  "--accent": "#eed49f",
  "--accent-secondary": "#ed8796",
  "--text-muted": "#939ab7",
  "--color-yellow": "#eed49f",
  "--color-green": "#a6da95",
  "--color-blue": "#8aadf4",
  "--color-pink": "#ed8796",
  "--color-purple": "#c6a0f6",
  "--color-orange": "#f5a97f",
  "--ctp-crust": "#181926",
  "--ctp-mantle": "#1e2030",
  "--ctp-base": "#24273a",
  "--ctp-surface0": "#363a4f",
  "--ctp-surface1": "#494d64",
  "--ctp-surface2": "#5b6078",
  "--ctp-overlay1": "#8087a2",
  "--ctp-overlay2": "#939ab7",
  "--ctp-subtext0": "#a5adcb",
  "--ctp-subtext1": "#b8c0e0",
};

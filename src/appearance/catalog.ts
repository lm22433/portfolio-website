import type { Theme } from "./types";

export const DEFAULT_THEME_ID = "catppuccin_macchiato";

export const STORAGE_KEYS = {
  theme: "theme",
  font: "fontFamily",
  favorites: "favoriteThemes",
} as const;

export const THEMES: readonly Theme[] = [
  {
    id: "catppuccin_frappe",
    colors: {
      bg: "#232634",
      text: "#c6d0f5",
      sub: "#949cbb",
      main: "#e5c890",
      secondary: "#e78284",
      yellow: "#e5c890",
      green: "#a6d189",
      blue: "#8caaee",
      pink: "#e78284",
      purple: "#ca9ee6",
      orange: "#ef9f76",
    },
    ramp: {
      mantle: "#292c3c",
      base: "#303446",
      surface0: "#414559",
      surface1: "#51576d",
      surface2: "#626880",
      overlay1: "#838ba7",
      subtext0: "#a5adce",
      subtext1: "#b5bfe2",
    },
  },
  {
    id: "catppuccin_latte",
    colors: {
      bg: "#dce0e8",
      text: "#4c4f69",
      sub: "#7c7f93",
      main: "#df8e1d",
      secondary: "#d20f39",
      yellow: "#df8e1d",
      green: "#40a02b",
      blue: "#1e66f5",
      pink: "#d20f39",
      purple: "#8839ef",
      orange: "#fe640b",
    },
    ramp: {
      mantle: "#e6e9ef",
      base: "#eff1f5",
      surface0: "#ccd0da",
      surface1: "#bcc0cc",
      surface2: "#acb0be",
      overlay1: "#8c8fa1",
      subtext0: "#6c6f85",
      subtext1: "#5c5f77",
    },
  },
  {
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
  },
  {
    id: "catppuccin_mocha",
    colors: {
      bg: "#11111b",
      text: "#cdd6f4",
      sub: "#9399b2",
      main: "#f9e2af",
      secondary: "#f38ba8",
      yellow: "#f9e2af",
      green: "#a6e3a1",
      blue: "#89b4fa",
      pink: "#f38ba8",
      purple: "#cba6f7",
      orange: "#fab387",
    },
    ramp: {
      mantle: "#181825",
      base: "#1e1e2e",
      surface0: "#313244",
      surface1: "#45475a",
      surface2: "#585b70",
      overlay1: "#7f849c",
      subtext0: "#a6adc8",
      subtext1: "#bac2de",
    },
  },
  {
    id: "monokai_pro",
    colors: {
      bg: "#19181a",
      text: "#fcfcfa",
      sub: "#939293",
      main: "#ffd866",
      secondary: "#ff6188",
      yellow: "#ffd866",
      green: "#a9dc76",
      blue: "#78dce8",
      pink: "#ff6188",
      purple: "#ab9df2",
      orange: "#fc9867",
    },
    ramp: {
      mantle: "#221f22",
      base: "#2d2a2e",
      surface0: "#403e41",
      surface1: "#5b595c",
      surface2: "#727072",
      overlay1: "#939293",
      subtext0: "#c1c0c0",
      subtext1: "#e3e2e1",
    },
  },
];

export function getTheme(id: string): Theme | undefined {
  return THEMES.find((t) => t.id === id);
}

export function isThemeId(id: unknown): id is string {
  return typeof id === "string" && THEMES.some((t) => t.id === id);
}

/** Human label for a theme or font id: underscores become spaces. */
export function labelFromId(id: string): string {
  return id.replaceAll("_", " ");
}

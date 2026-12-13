export interface ThemeCore {
  bg: string;
  text: string;
  sub: string;
  main: string;
  secondary: string;
  yellow: string;
  green: string;
  blue: string;
  pink: string;
  purple: string;
  orange: string;
}

export type RampKey =
  | "mantle"
  | "base"
  | "surface0"
  | "surface1"
  | "surface2"
  | "overlay1"
  | "subtext0"
  | "subtext1";

export interface Theme {
  id: string;
  colors: ThemeCore;
  ramp?: Partial<Record<RampKey, string>>;
}

export interface FontFamily {
  id: string;
  cssVar: `--font-${string}`;
}

export type ThemeTokens = Record<`--${string}`, string>;

/** Default bg-to-text mix amount for each surface/text ramp step. */
export const RAMP_MIX: Record<RampKey, number> = {
  mantle: 0.035,
  base: 0.07,
  surface0: 0.17,
  surface1: 0.275,
  surface2: 0.375,
  overlay1: 0.58,
  subtext0: 0.79,
  subtext1: 0.9,
};

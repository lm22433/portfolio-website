import { ensureContrast, mix } from "./color";
import { RAMP_MIX, type RampKey, type Theme, type ThemeTokens } from "./types";

const MIN_CONTRAST = 4.5;

/** Expands a theme's core colours into the site's full CSS token set. */
export function resolveTokens(theme: Theme): ThemeTokens {
  const { colors: c, ramp } = theme;
  const prime = (fg: string) => ensureContrast(fg, c.bg, MIN_CONTRAST, c.text);
  const step = (k: RampKey) => ramp?.[k] ?? mix(c.bg, c.text, RAMP_MIX[k]);
  const sub = prime(c.sub);

  return {
    "--background": c.bg,
    "--foreground": c.text,
    "--accent": prime(c.main),
    "--accent-secondary": prime(c.secondary),
    "--text-muted": sub,
    "--color-yellow": prime(c.yellow),
    "--color-green": prime(c.green),
    "--color-blue": prime(c.blue),
    "--color-pink": prime(c.pink),
    "--color-purple": prime(c.purple),
    "--color-orange": prime(c.orange),
    "--ctp-crust": c.bg,
    "--ctp-mantle": step("mantle"),
    "--ctp-base": step("base"),
    "--ctp-surface0": step("surface0"),
    "--ctp-surface1": step("surface1"),
    "--ctp-surface2": step("surface2"),
    "--ctp-overlay1": step("overlay1"),
    "--ctp-overlay2": sub,
    "--ctp-subtext0": step("subtext0"),
    "--ctp-subtext1": step("subtext1"),
  };
}

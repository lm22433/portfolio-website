type Rgb = [number, number, number];

function parse(hex: string): Rgb {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => Number.parseInt(h.slice(i, i + 2), 16)) as Rgb;
}

function toHex(rgb: Rgb): string {
  return `#${rgb.map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

/** Per-channel sRGB lerp; amount 0 returns `from`, 1 returns `to`. */
export function mix(from: string, to: string, amount: number): string {
  const a = parse(from);
  const b = parse(to);
  return toHex(a.map((c, i) => Math.round(c + (b[i] - c) * amount)) as Rgb);
}

/** WCAG 2.x relative luminance. */
export function relativeLuminance(hex: string): number {
  const [r, g, b] = parse(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export function isDark(hex: string): boolean {
  return relativeLuminance(hex) < 0.179;
}

/**
 * Returns `fg` if it meets `min` contrast against `bg`; otherwise the first
 * mix of `fg` toward `toward` (k = 0.05 steps) that does.
 */
export function ensureContrast(
  fg: string,
  bg: string,
  min: number,
  toward: string,
): string {
  if (contrastRatio(fg, bg) >= min) return fg;
  for (let step = 1; step <= 20; step++) {
    const candidate = mix(fg, toward, step * 0.05);
    if (contrastRatio(candidate, bg) >= min) return candidate;
  }
  return toward;
}

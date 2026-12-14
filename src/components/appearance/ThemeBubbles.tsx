import type { Theme } from "@/appearance/types";

const dot = "size-2 rounded-full";

/** Monkeytype-style swatch: a pill in the theme's bg with main/sub/text dots. */
export default function ThemeBubbles({ theme }: Readonly<{ theme: Theme }>) {
  const { bg, main, sub, text } = theme.colors;
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-1 ring-1 ring-current/15"
      style={{ backgroundColor: bg }}
    >
      <span className={dot} style={{ backgroundColor: main }} />
      <span className={dot} style={{ backgroundColor: sub }} />
      <span className={dot} style={{ backgroundColor: text }} />
    </span>
  );
}

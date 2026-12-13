import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { labelFromId } from "./catalog";
import { buildFontStylesheet, DEFAULT_FONT_ID, FONTS, getFont } from "./fonts";

describe("font catalogue", () => {
  it("lists the fonts in sorted order", () => {
    expect(FONTS.map((f) => f.id)).toEqual([
      "iosevka",
      "jetbrains_mono",
      "maple_mono",
    ]);
  });

  it("has a default font and readable labels", () => {
    expect(getFont(DEFAULT_FONT_ID)).toBeDefined();
    expect(labelFromId("maple_mono")).toBe("maple mono");
  });

  it("builds the font stylesheet", () => {
    const css = buildFontStylesheet(FONTS, DEFAULT_FONT_ID);
    expect(css).toContain(
      'html[data-font="iosevka"]{--font-active:var(--font-iosevka)}',
    );
    expect(css).toContain(":root{--font-active:var(--font-jetbrains-mono)}");
  });

  it("keeps every subset woff2 under 150 000 bytes", () => {
    const dir = path.join(process.cwd(), "src/fonts");
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".woff2"));
    expect(files).toHaveLength(6);
    for (const f of files) {
      expect(fs.statSync(path.join(dir, f)).size).toBeLessThan(150_000);
    }
  });
});

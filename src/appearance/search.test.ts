import { describe, expect, it } from "vitest";
import { THEMES } from "./catalog";
import { matchesQuery, orderThemes } from "./search";

const ids = (q: string, fav: string[] = []) =>
  orderThemes(THEMES, fav, q).map((t) => t.id);

describe("orderThemes", () => {
  it("returns all themes for empty or blank query", () => {
    expect(ids("")).toHaveLength(THEMES.length);
    expect(ids("   ")).toHaveLength(THEMES.length);
  });
  it("matches by substring", () => {
    expect(ids("cat")).toEqual([
      "catppuccin_frappe",
      "catppuccin_latte",
      "catppuccin_macchiato",
      "catppuccin_mocha",
    ]);
  });
  it("requires every term", () => {
    expect(ids("cat moc")).toEqual(["catppuccin_mocha"]);
  });
  it("is case-insensitive", () => {
    expect(ids("MONO")).toEqual(["monokai_pro"]);
  });
  it("returns empty for no match", () => {
    expect(ids("zzz")).toEqual([]);
  });
  it("puts favourites first in catalogue order", () => {
    expect(ids("", ["monokai_pro", "catppuccin_latte"]).slice(0, 2)).toEqual([
      "catppuccin_latte",
      "monokai_pro",
    ]);
  });
  it("excludes favourites that do not match", () => {
    expect(ids("mocha", ["monokai_pro"])).toEqual(["catppuccin_mocha"]);
  });
  it("does not mutate inputs", () => {
    const fav = ["monokai_pro"];
    const before = THEMES.map((t) => t.id);
    orderThemes(THEMES, fav, "");
    expect(THEMES.map((t) => t.id)).toEqual(before);
    expect(fav).toEqual(["monokai_pro"]);
  });
});

describe("matchesQuery", () => {
  it("matches font labels", () => {
    expect(matchesQuery("maple mono", "mono")).toBe(true);
  });
  it("matches root entries", () => {
    expect(matchesQuery("font family...", "fam")).toBe(true);
  });
});

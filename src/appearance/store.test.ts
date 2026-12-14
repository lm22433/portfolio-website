import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  __resetForTests,
  clearPreview,
  closePalette,
  getFavorites,
  getFontId,
  getPaletteView,
  getThemeId,
  openPalette,
  previewFont,
  previewTheme,
  setFont,
  setTheme,
  subscribe,
  toggleFavorite,
} from "./store";

const html = () => document.documentElement;

describe("appearance store", () => {
  beforeEach(() => {
    __resetForTests();
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("setTheme applies and persists", () => {
    setTheme("monokai_pro");
    expect(html().dataset.theme).toBe("monokai_pro");
    expect(localStorage.getItem("theme")).toBe("monokai_pro");
    expect(getThemeId()).toBe("monokai_pro");
  });

  it("setFont applies and persists", () => {
    setFont("iosevka");
    expect(html().dataset.font).toBe("iosevka");
    expect(localStorage.getItem("fontFamily")).toBe("iosevka");
    expect(getFontId()).toBe("iosevka");
  });

  it("reads initial values from html attributes, validated", () => {
    html().dataset.theme = "catppuccin_latte";
    html().dataset.font = "bogus";
    expect(getThemeId()).toBe("catppuccin_latte");
    expect(getFontId()).toBe("jetbrains_mono");
  });

  it("ignores unknown ids", () => {
    setTheme("nope");
    setFont("nope");
    previewTheme("nope");
    previewFont("nope");
    expect(html().dataset.theme).toBeUndefined();
    expect(html().dataset.font).toBeUndefined();
    expect(localStorage.getItem("theme")).toBeNull();
    expect(localStorage.getItem("fontFamily")).toBeNull();
  });

  it("previews then restores committed values without writing storage", () => {
    setTheme("monokai_pro");
    setFont("iosevka");
    const spy = vi.spyOn(Storage.prototype, "setItem");
    previewTheme("catppuccin_mocha");
    previewFont("maple_mono");
    expect(html().dataset.theme).toBe("catppuccin_mocha");
    expect(html().dataset.font).toBe("maple_mono");
    clearPreview();
    expect(html().dataset.theme).toBe("monokai_pro");
    expect(html().dataset.font).toBe("iosevka");
    expect(spy).not.toHaveBeenCalled();
  });

  it("keeps meta theme-color in step with the applied theme", () => {
    document.head.innerHTML = '<meta name="theme-color" content="#000">';
    const meta = () =>
      document.querySelector("meta[name=theme-color]")?.getAttribute("content");
    setTheme("monokai_pro");
    const committed = meta();
    expect(committed).not.toBe("#000");
    previewTheme("catppuccin_latte");
    expect(meta()).toBe("#dce0e8");
    clearPreview();
    expect(meta()).toBe(committed);
    document.head.innerHTML = "";
  });

  it("toggles favourites and round-trips storage", () => {
    toggleFavorite("catppuccin_mocha");
    expect(getFavorites()).toEqual(["catppuccin_mocha"]);
    expect(JSON.parse(localStorage.getItem("favoriteThemes") ?? "")).toEqual([
      "catppuccin_mocha",
    ]);
    toggleFavorite("catppuccin_mocha");
    expect(getFavorites()).toEqual([]);
    expect(JSON.parse(localStorage.getItem("favoriteThemes") ?? "")).toEqual(
      [],
    );
  });

  it("returns [] for malformed favourites and filters unknown ids", () => {
    localStorage.setItem("favoriteThemes", "{bad");
    expect(getFavorites()).toEqual([]);
    __resetForTests();
    localStorage.setItem(
      "favoriteThemes",
      JSON.stringify(["catppuccin_mocha", "zzz"]),
    );
    expect(getFavorites()).toEqual(["catppuccin_mocha"]);
  });

  it("returns a stable favourites reference", () => {
    expect(getFavorites()).toBe(getFavorites());
    toggleFavorite("catppuccin_mocha");
    expect(getFavorites()).toBe(getFavorites());
  });

  it("swallows storage errors", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    expect(() => setTheme("monokai_pro")).not.toThrow();
    expect(() => setFont("iosevka")).not.toThrow();
    expect(() => toggleFavorite("catppuccin_mocha")).not.toThrow();
    expect(html().dataset.theme).toBe("monokai_pro");
    expect(html().dataset.font).toBe("iosevka");
  });

  it("opens and closes the palette", () => {
    expect(getPaletteView()).toBeNull();
    openPalette();
    expect(getPaletteView()).toBe("root");
    openPalette("font");
    expect(getPaletteView()).toBe("font");
    closePalette();
    expect(getPaletteView()).toBeNull();
  });

  it("notifies subscribers on each mutation and supports unsubscribe", () => {
    const fn = vi.fn();
    const off = subscribe(fn);
    setTheme("monokai_pro");
    setFont("iosevka");
    toggleFavorite("catppuccin_mocha");
    openPalette("theme");
    closePalette();
    expect(fn).toHaveBeenCalledTimes(5);
    off();
    setTheme("catppuccin_latte");
    expect(fn).toHaveBeenCalledTimes(5);
  });

  it("preview before first read does not capture the preview (theme)", () => {
    html().dataset.theme = "catppuccin_latte";
    __resetForTests();
    previewTheme("monokai_pro");
    clearPreview();
    expect(html().dataset.theme).toBe("catppuccin_latte");
    expect(getThemeId()).toBe("catppuccin_latte");
  });

  it("preview before first read does not capture the preview (font)", () => {
    html().dataset.font = "iosevka";
    __resetForTests();
    previewFont("maple_mono");
    clearPreview();
    expect(html().dataset.font).toBe("iosevka");
    expect(getFontId()).toBe("iosevka");
  });
});

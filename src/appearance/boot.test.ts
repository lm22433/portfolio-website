import { afterEach, describe, expect, it, vi } from "vitest";
import { buildBootScript } from "./boot";
import { THEMES } from "./catalog";
import { FONTS } from "./fonts";

const run = () => new Function(buildBootScript(THEMES, FONTS))();
const root = document.documentElement;

afterEach(() => {
  vi.restoreAllMocks();
  document.head.innerHTML = "";
});

describe("boot script", () => {
  it("applies stored theme and font", () => {
    localStorage.setItem("theme", "monokai_pro");
    localStorage.setItem("fontFamily", "iosevka");
    run();
    expect(root.dataset.theme).toBe("monokai_pro");
    expect(root.dataset.font).toBe("iosevka");
  });

  it("sets meta theme-color to the theme bg", () => {
    document.head.innerHTML = '<meta name="theme-color" content="#000">';
    localStorage.setItem("theme", "monokai_pro");
    run();
    const bg = THEMES.find((t) => t.id === "monokai_pro")?.colors.bg;
    expect(
      document.querySelector("meta[name=theme-color]")?.getAttribute("content"),
    ).toBe(bg);
  });

  it("ignores unknown ids", () => {
    localStorage.setItem("theme", "serika_dark");
    localStorage.setItem("fontFamily", "comic_sans");
    run();
    expect(root.dataset.theme).toBeUndefined();
    expect(root.dataset.font).toBeUndefined();
  });

  it("does not throw when storage throws", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("denied");
    });
    expect(run).not.toThrow();
  });
});

import { describe, expect, it } from "vitest";
import { contrastRatio, ensureContrast, isDark, mix } from "./color";

describe("color", () => {
  it("mixes channels", () => {
    expect(mix("#000000", "#ffffff", 0.5)).toBe("#808080");
    expect(mix("#181926", "#cad3f5", 0)).toBe("#181926");
    expect(mix("#181926", "#cad3f5", 1)).toBe("#cad3f5");
  });

  it("computes contrast", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 1);
    expect(contrastRatio("#cad3f5", "#181926")).toBeGreaterThan(11);
  });

  it("detects dark colours", () => {
    expect(isDark("#181926")).toBe(true);
    expect(isDark("#eff1f5")).toBe(false);
  });

  it("ensures contrast", () => {
    expect(ensureContrast("#8aadf4", "#181926", 4.5, "#cad3f5")).toBe(
      "#8aadf4",
    );
    const y = ensureContrast("#df8e1d", "#dce0e8", 4.5, "#4c4f69");
    expect(y).not.toBe("#df8e1d");
    expect(contrastRatio(y, "#dce0e8")).toBeGreaterThanOrEqual(4.5);
  });
});

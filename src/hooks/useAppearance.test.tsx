import { act, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { __resetForTests, setFont, setTheme } from "@/appearance/store";
import { useFontId, useThemeId } from "./useAppearance";

function Probe() {
  const theme = useThemeId();
  const font = useFontId();
  return <p data-testid="out">{`${theme}|${font}`}</p>;
}

describe("useAppearance hooks", () => {
  beforeEach(() => {
    __resetForTests();
  });

  it("re-render after setTheme and setFont", () => {
    render(<Probe />);
    expect(screen.getByTestId("out").textContent).toBe(
      "catppuccin_macchiato|jetbrains_mono",
    );
    act(() => setTheme("monokai_pro"));
    act(() => setFont("iosevka"));
    expect(screen.getByTestId("out").textContent).toBe("monokai_pro|iosevka");
  });
});

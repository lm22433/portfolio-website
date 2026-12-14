import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import {
  __resetForTests,
  getFavorites,
  getThemeId,
  openPalette,
  type PaletteView,
  setFont,
  setTheme,
} from "@/appearance/store";
import CommandLine from "./CommandLine";

const html = document.documentElement;

function dialog(): HTMLDialogElement {
  const el = document.querySelector<HTMLDialogElement>("dialog.command-line");
  if (!el) throw new Error("command line dialog not rendered");
  return el;
}

function option(view: PaletteView, id: string): HTMLElement {
  const el = document.getElementById(`cmd-${view}-${id}`);
  if (!el) throw new Error(`option ${view}/${id} not rendered`);
  return el;
}

function selectedIds(): string[] {
  return screen
    .getAllByRole("option")
    .filter((o) => o.getAttribute("aria-selected") === "true")
    .map((o) => o.id);
}

function setup(view: PaletteView) {
  setTheme("catppuccin_macchiato");
  setFont("jetbrains_mono");
  const user = userEvent.setup();
  render(<CommandLine />);
  act(() => openPalette(view));
  return { user, input: screen.getByRole("combobox") };
}

beforeEach(() => {
  __resetForTests();
});

describe("CommandLine root view", () => {
  it("focuses the input and lists two options with theme... selected", () => {
    const { input } = setup("root");
    expect(dialog().open).toBe(true);
    expect(document.activeElement).toBe(input);
    expect(input.getAttribute("aria-expanded")).toBe("true");
    expect(input).toHaveProperty("placeholder", "Search...");
    const options = screen.getAllByRole("option");
    expect(options.map((o) => o.textContent)).toEqual([
      "theme...",
      "font family...",
    ]);
    expect(selectedIds()).toEqual(["cmd-root-theme"]);
    expect(input.getAttribute("aria-activedescendant")).toBe("cmd-root-theme");
  });

  it("Enter on theme... opens the theme view with the committed theme selected", async () => {
    const { user, input } = setup("root");
    await user.keyboard("{Enter}");
    expect(input).toHaveProperty("placeholder", "Search themes...");
    expect(selectedIds()).toEqual(["cmd-theme-catppuccin_macchiato"]);
    expect(dialog().open).toBe(true);
  });

  it("typing font then Enter opens the font view with jetbrains_mono selected", async () => {
    const { user, input } = setup("root");
    await user.type(input, "font");
    expect(selectedIds()).toEqual(["cmd-root-font"]);
    await user.keyboard("{Enter}");
    expect(input).toHaveProperty("placeholder", "Search fonts...");
    expect(input).toHaveProperty("value", "");
    expect(selectedIds()).toEqual(["cmd-font-jetbrains_mono"]);
  });

  it("Backspace on an empty input in the theme view returns to root", async () => {
    const { user, input } = setup("theme");
    await user.keyboard("{Backspace}");
    expect(input).toHaveProperty("placeholder", "Search...");
    expect(selectedIds()).toEqual(["cmd-root-theme"]);
  });

  it("reports aria-expanded=false while closed", async () => {
    const { user, input } = setup("root");
    await user.keyboard("{Escape}");
    expect(dialog().open).toBe(false);
    expect(input.getAttribute("aria-expanded")).toBe("false");
  });
});

describe("CommandLine theme view", () => {
  it("ArrowDown previews the next option", async () => {
    const { user } = setup("theme");
    await user.keyboard("{ArrowDown}");
    expect(html.dataset.theme).toBe("catppuccin_mocha");
    expect(selectedIds()).toEqual(["cmd-theme-catppuccin_mocha"]);
  });

  it("Tab and Shift+Tab move the highlight without moving focus", async () => {
    const { user, input } = setup("theme");
    await user.keyboard("{Tab}");
    expect(html.dataset.theme).toBe("catppuccin_mocha");
    await user.keyboard("{Shift>}{Tab}{/Shift}");
    expect(html.dataset.theme).toBe("catppuccin_macchiato");
    expect(document.activeElement).toBe(input);
  });

  it("ArrowUp on the first option wraps to the last", async () => {
    const { user } = setup("theme");
    await user.keyboard("{ArrowUp}{ArrowUp}");
    expect(selectedIds()).toEqual(["cmd-theme-catppuccin_frappe"]);
    await user.keyboard("{ArrowUp}");
    expect(selectedIds()).toEqual(["cmd-theme-monokai_pro"]);
    expect(html.dataset.theme).toBe("monokai_pro");
  });

  it("typing monokai then Enter commits it and closes", async () => {
    const { user, input } = setup("theme");
    await user.type(input, "monokai");
    expect(html.dataset.theme).toBe("monokai_pro");
    await user.keyboard("{Enter}");
    expect(localStorage.getItem("theme")).toBe("monokai_pro");
    expect(html.dataset.theme).toBe("monokai_pro");
    expect(dialog().open).toBe(false);
  });

  it("ArrowDown then Escape closes and reverts without storing", async () => {
    const { user } = setup("theme");
    await user.keyboard("{ArrowDown}");
    expect(html.dataset.theme).toBe("catppuccin_mocha");
    await user.keyboard("{Escape}");
    expect(dialog().open).toBe(false);
    expect(html.dataset.theme).toBe("catppuccin_macchiato");
    expect(localStorage.getItem("theme")).toBe("catppuccin_macchiato");
  });

  it("a click on the backdrop (the dialog itself) reverts the preview", async () => {
    const { user } = setup("theme");
    await user.keyboard("{ArrowDown}");
    fireEvent.click(dialog());
    expect(dialog().open).toBe(false);
    expect(html.dataset.theme).toBe("catppuccin_macchiato");
  });

  it("pointermove previews a row and clicking it commits", async () => {
    const { user } = setup("theme");
    fireEvent.pointerMove(option("theme", "catppuccin_latte"));
    expect(html.dataset.theme).toBe("catppuccin_latte");
    expect(selectedIds()).toEqual(["cmd-theme-catppuccin_latte"]);
    await user.click(option("theme", "catppuccin_latte"));
    expect(localStorage.getItem("theme")).toBe("catppuccin_latte");
    expect(dialog().open).toBe(false);
  });

  it("clicking the star moves monokai_pro to the top without committing or closing", async () => {
    const { user, input } = setup("theme");
    expect(screen.getByRole("option", { name: "monokai pro" }).id).toBe(
      "cmd-theme-monokai_pro",
    );
    const star = option("theme", "monokai_pro").querySelector("button");
    if (!star) throw new Error("star button not rendered");
    expect(star.getAttribute("aria-hidden")).toBe("true");
    await user.click(star);
    expect(screen.getAllByRole("option")[0].id).toBe("cmd-theme-monokai_pro");
    expect(
      screen.getByRole("option", { name: "monokai pro, favourite" }).id,
    ).toBe("cmd-theme-monokai_pro");
    expect(dialog().open).toBe(true);
    expect(getThemeId()).toBe("catppuccin_macchiato");
    expect(localStorage.getItem("theme")).toBe("catppuccin_macchiato");
    expect(document.activeElement).toBe(input);
  });

  it("Shift+Enter toggles the highlighted theme as a favourite without committing", async () => {
    const { user } = setup("theme");
    await user.keyboard("{ArrowDown}{ArrowDown}");
    expect(selectedIds()).toEqual(["cmd-theme-monokai_pro"]);
    await user.keyboard("{Shift>}{Enter}{/Shift}");
    expect(getFavorites()).toContain("monokai_pro");
    expect(dialog().open).toBe(true);
    expect(localStorage.getItem("theme")).toBe("catppuccin_macchiato");
    expect(selectedIds()).toEqual(["cmd-theme-monokai_pro"]);
    expect(screen.getAllByRole("option")[0].id).toBe("cmd-theme-monokai_pro");
    await user.keyboard("{Shift>}{Enter}{/Shift}");
    expect(getFavorites()).not.toContain("monokai_pro");
  });

  it("describes the keys, including shift+enter favourite, to assistive tech", () => {
    const { input } = setup("theme");
    const id = input.getAttribute("aria-describedby");
    expect(id).toBeTruthy();
    const description = document.getElementById(String(id))?.textContent ?? "";
    expect(description).toMatch(/shift\+enter/i);
    expect(description).toMatch(/favourite/i);
  });

  it("typing zzz shows nothing found and keeps the committed theme", async () => {
    const { user, input } = setup("theme");
    await user.keyboard("{ArrowDown}");
    await user.type(input, "zzz");
    expect(screen.getByText("nothing found")).toBeTruthy();
    expect(screen.queryAllByRole("option")).toHaveLength(0);
    expect(html.dataset.theme).toBe("catppuccin_macchiato");
  });

  it("marks the committed row with the current-value check", () => {
    setup("theme");
    const row = option("theme", "catppuccin_macchiato");
    expect(within(row).getByTestId("current-value")).toBeTruthy();
    expect(screen.getAllByTestId("current-value")).toHaveLength(1);
  });
});

describe("CommandLine font view", () => {
  it("ArrowDown previews maple_mono and Enter commits it", async () => {
    const { user } = setup("font");
    await user.keyboard("{ArrowDown}");
    expect(html.dataset.font).toBe("maple_mono");
    await user.keyboard("{Enter}");
    expect(localStorage.getItem("fontFamily")).toBe("maple_mono");
    expect(dialog().open).toBe(false);
  });

  it("Shift+Enter in the font view does not commit or close", async () => {
    const { user } = setup("font");
    await user.keyboard("{ArrowDown}");
    await user.keyboard("{Shift>}{Enter}{/Shift}");
    expect(localStorage.getItem("fontFamily")).toBe("jetbrains_mono");
    expect(dialog().open).toBe(true);
    expect(selectedIds()).toEqual(["cmd-font-maple_mono"]);
  });

  it("renders each label in its own font", () => {
    setup("font");
    const label = within(option("font", "iosevka")).getByText("iosevka");
    expect(label.style.fontFamily).toContain("--font-iosevka");
  });
});

describe("CommandLine cross-view revert", () => {
  it("reverts a font preview after returning to root and pressing Escape", async () => {
    const { user } = setup("font");
    await user.keyboard("{ArrowDown}");
    expect(html.dataset.font).toBe("maple_mono");
    await user.keyboard("{Backspace}");
    await user.keyboard("{Escape}");
    expect(html.dataset.font).toBe("jetbrains_mono");
  });
});

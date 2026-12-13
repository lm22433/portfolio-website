import { render } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { __resetForTests, getPaletteView } from "@/appearance/store";
import { useCommandLineShortcut } from "./useCommandLineShortcut";

function Harness() {
  useCommandLineShortcut();
  return null;
}

function press(
  target: EventTarget,
  init: KeyboardEventInit,
  preventFirst = false,
) {
  const e = new KeyboardEvent("keydown", {
    bubbles: true,
    cancelable: true,
    ...init,
  });
  if (preventFirst) e.preventDefault();
  target.dispatchEvent(e);
  return e;
}

describe("useCommandLineShortcut", () => {
  beforeEach(() => {
    __resetForTests();
    document.body.replaceChildren();
    render(<Harness />);
  });

  it("opens root on Escape from body", () => {
    const e = press(document.body, { key: "Escape" });
    expect(getPaletteView()).toBe("root");
    expect(e.defaultPrevented).toBe(true);
  });

  it("ignores Escape in an input", () => {
    const input = document.createElement("input");
    document.body.append(input);
    input.focus();
    press(input, { key: "Escape" });
    expect(getPaletteView()).toBeNull();
  });

  it("opens on Escape inside contenteditable=false", () => {
    const wrap = document.createElement("div");
    wrap.setAttribute("contenteditable", "false");
    const btn = document.createElement("button");
    wrap.append(btn);
    document.body.append(wrap);
    btn.focus();
    press(btn, { key: "Escape" });
    expect(getPaletteView()).toBe("root");
  });

  it("ignores Escape while aria-expanded=true exists", () => {
    const b = document.createElement("button");
    b.setAttribute("aria-expanded", "true");
    document.body.append(b);
    press(document.body, { key: "Escape" });
    expect(getPaletteView()).toBeNull();
  });

  it("ignores Escape while a dialog is open", () => {
    const d = document.createElement("dialog");
    d.setAttribute("open", "");
    document.body.append(d);
    press(document.body, { key: "Escape" });
    expect(getPaletteView()).toBeNull();
  });

  it("ignores an already-defaultPrevented Escape", () => {
    press(document.body, { key: "Escape" }, true);
    expect(getPaletteView()).toBeNull();
  });

  it("ignores key repeats", () => {
    press(document.body, { key: "Escape", repeat: true });
    expect(getPaletteView()).toBeNull();
  });

  it("opens root on Ctrl+Shift+P and prevents default", () => {
    const e = press(document.body, { key: "P", ctrlKey: true, shiftKey: true });
    expect(getPaletteView()).toBe("root");
    expect(e.defaultPrevented).toBe(true);
  });

  it("opens root on Meta+Shift+P", () => {
    press(document.body, { key: "P", metaKey: true, shiftKey: true });
    expect(getPaletteView()).toBe("root");
  });

  it("ignores Ctrl+Shift+P while a dialog is open", () => {
    const d = document.createElement("dialog");
    d.setAttribute("open", "");
    document.body.append(d);
    press(document.body, { key: "P", ctrlKey: true, shiftKey: true });
    expect(getPaletteView()).toBeNull();
  });
});

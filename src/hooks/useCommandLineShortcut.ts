"use client";

import { useEffect } from "react";
import { openPalette } from "@/appearance/store";

const EDITABLE =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"])';

export function isEditable(el: Element | null): boolean {
  return !!el?.closest(EDITABLE);
}

function dialogOpen(): boolean {
  return !!document.querySelector("dialog[open]");
}

/** Opens the command line on Escape or Ctrl/Cmd+Shift+P. Mount once. */
export function useCommandLineShortcut(): void {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.repeat) return;
      if (e.key === "Escape") {
        if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
        if (
          isEditable(document.activeElement) ||
          (e.target instanceof Element && isEditable(e.target))
        )
          return;
        if (dialogOpen()) return;
        if (document.querySelector('[aria-expanded="true"]')) return;
        // Stop the browser from treating this same Escape as a close request
        // for the dialog that opens synchronously below.
        e.preventDefault();
        openPalette("root");
        return;
      }
      if (
        (e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        e.key.toLowerCase() === "p"
      ) {
        if (dialogOpen()) return;
        e.preventDefault();
        openPalette("root");
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);
}

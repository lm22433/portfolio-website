import { STORAGE_KEYS } from "./catalog";
import type { FontFamily, Theme } from "./types";

/** Self-invoking ES5 script that applies the stored theme/font before first paint. */
export function buildBootScript(
  themes: readonly Theme[],
  fonts: readonly FontFamily[],
): string {
  const bgById: Record<string, string> = {};
  for (const t of themes) bgById[t.id] = t.colors.bg;
  const fontIds = fonts.map((f) => f.id);
  return (
    "(function(){try{" +
    "var d=document.documentElement," +
    `bg=${JSON.stringify(bgById)},` +
    `fonts=${JSON.stringify(fontIds)},` +
    `t=localStorage.getItem(${JSON.stringify(STORAGE_KEYS.theme)}),` +
    `f=localStorage.getItem(${JSON.stringify(STORAGE_KEYS.font)});` +
    "if(t&&Object.prototype.hasOwnProperty.call(bg,t)){d.dataset.theme=t;" +
    "var m=document.querySelector('meta[name=theme-color]');" +
    "if(m)m.setAttribute('content',bg[t]);}" +
    "if(f&&fonts.indexOf(f)!==-1){d.dataset.font=f;}" +
    "}catch(e){}})();"
  );
}

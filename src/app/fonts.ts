import localFont from "next/font/local";

export const jetbrainsMono = localFont({
  src: [
    {
      path: "../fonts/JetBrainsMonoNerdFontMono-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/JetBrainsMonoNerdFontMono-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/JetBrainsMonoNerdFontMono-Italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-jetbrains-mono",
});

export const iosevka = localFont({
  src: [
    { path: "../fonts/Iosevka-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Iosevka-Bold.woff2", weight: "700", style: "normal" },
    { path: "../fonts/Iosevka-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-iosevka",
  preload: false,
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
  adjustFontFallback: false,
});

export const mapleMono = localFont({
  src: [
    {
      path: "../fonts/MapleMono-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    { path: "../fonts/MapleMono-Bold.woff2", weight: "700", style: "normal" },
    { path: "../fonts/MapleMono-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-maple-mono",
  preload: false,
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
  adjustFontFallback: false,
});

export const fontVariables = [
  jetbrainsMono.variable,
  iosevka.variable,
  mapleMono.variable,
].join(" ");

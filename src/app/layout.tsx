import type { Metadata, Viewport } from "next";
import { buildBootScript } from "@/appearance/boot";
import { DEFAULT_THEME_ID, THEMES } from "@/appearance/catalog";
import { buildThemeStylesheet } from "@/appearance/css";
import {
  buildFontStylesheet,
  DEFAULT_FONT_ID,
  FONTS,
} from "@/appearance/fonts";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio | Harry Greentree",
  description: "Personal portfolio showcasing my projects and skills",
};

export const viewport: Viewport = {
  themeColor: "#181926",
  colorScheme: "dark light",
};

const APPEARANCE_CSS =
  buildThemeStylesheet(THEMES, DEFAULT_THEME_ID) +
  buildFontStylesheet(FONTS, DEFAULT_FONT_ID);
const BOOT_SCRIPT = buildBootScript(THEMES, FONTS);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME_ID}
      data-font={DEFAULT_FONT_ID}
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: build-time constant */}
        <style dangerouslySetInnerHTML={{ __html: APPEARANCE_CSS }} />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: build-time constant */}
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const jetBrainsMono = localFont({
  src: [
    {
      path: "../fonts/JetBrainsMono-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/JetBrainsMono-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/JetBrainsMono-Italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-jetbrains-mono",
});

// Not applied anywhere yet; use the `font-maple` Tailwind utility.
// preload is off so unused font files are not fetched on every page.
const mapleMono = localFont({
  src: [
    {
      path: "../fonts/MapleMono-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/MapleMono-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/MapleMono-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-maple-mono",
  preload: false,
});

export const metadata: Metadata = {
  title: "Harry Greentree | Graduate Software Engineer",
  description: "Harry Greentree, Graduate Software Engineer @ Graphcore",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="macchiato">
      <body
        className={`${jetBrainsMono.variable} ${mapleMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

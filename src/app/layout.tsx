import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const jetBrainsMono = localFont({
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

export const metadata: Metadata = {
  title: "Portfolio | Harry Greentree",
  description: "Personal portfolio showcasing my projects and skills",
};

export const viewport: Viewport = {
  themeColor: "#181926",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="macchiato" className={jetBrainsMono.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}

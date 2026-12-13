import type { Metadata, Viewport } from "next";
import { jetbrainsMono } from "./fonts";
import "./globals.css";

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
    <html lang="en" data-theme="macchiato" className={jetbrainsMono.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}

"use client";

import { GitBranch, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import SocialIcons from "./SocialIcons";

const LINE_HEIGHT = 24; // px per "line" for the Ln counter

/** Fixed bottom status bar; Ln tracks the scroll position. */
export default function Footer({
  branch,
  hash,
}: Readonly<{ branch: string; hash: string }>) {
  const [line, setLine] = useState(1);

  useEffect(() => {
    const onScroll = () =>
      setLine(Math.floor(globalThis.scrollY / LINE_HEIGHT) + 1);
    onScroll();
    globalThis.addEventListener("scroll", onScroll, { passive: true });
    return () => globalThis.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="fixed inset-x-0 bottom-0 z-50 flex h-7 items-center justify-between gap-4 bg-blue px-3 text-xs text-background">
      <div className="flex min-w-0 items-center gap-4">
        <span className="inline-flex items-center gap-1">
          <GitBranch className="size-3.5" aria-hidden="true" />
          {branch}
          {hash && <span className="hidden sm:inline">@{hash}</span>}
        </span>
        <span className="hidden items-center gap-1 sm:inline-flex">
          <RefreshCw className="size-3.5" aria-hidden="true" /> 0↓ 0↑
        </span>
        <span className="truncate">
          © {new Date().getFullYear()} Harry Greentree
        </span>
      </div>
      <div className="flex shrink-0 items-center gap-4">
        <span className="hidden tabular-nums sm:inline">Ln {line}, Col 1</span>
        <span className="hidden md:inline">UTF-8</span>
        <span className="hidden md:inline">LF</span>
        <span className="hidden lg:inline">TypeScript JSX</span>
        <SocialIcons />
      </div>
    </footer>
  );
}

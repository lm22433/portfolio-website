"use client";

import { ChevronRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { scrollToSection, useActiveSection } from "@/hooks/useActiveSection";
import { openCV } from "@/utils/openCV";

const tabs = [
  { id: "home", file: "README.md", dot: "bg-accent" },
  { id: "about", file: "about.md", dot: "bg-blue" },
  { id: "projects", file: "projects.tsx", dot: "bg-purple" },
  { id: "contact", file: "contact.ts", dot: "bg-yellow" },
  { id: "cv", file: "cv.pdf", dot: "bg-pink" },
];

/** Editor tab bar + breadcrumbs; the active tab follows the scroll position. */
export default function Navbar() {
  const active = useActiveSection();
  const stripRef = useRef<HTMLUListElement>(null);
  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  // Keep the active tab visible when the strip scrolls (mobile).
  useEffect(() => {
    const strip = stripRef.current;
    const tab = strip?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    if (!strip || !tab) return;
    const left = tab.offsetLeft - strip.offsetLeft;
    if (
      left < strip.scrollLeft ||
      left + tab.offsetWidth > strip.scrollLeft + strip.clientWidth
    ) {
      strip.scrollTo({ left: left - 16, behavior: "smooth" });
    }
  }, [active]);

  const go = (id: string) => (id === "cv" ? openCV() : scrollToSection(id));

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background text-sm"
    >
      <div className="flex items-stretch bg-[color-mix(in_srgb,var(--background)_50%,var(--background-lighter))]">
        <button
          type="button"
          onClick={() => go("home")}
          className="hidden shrink-0 cursor-pointer items-center px-4 font-bold text-accent hover:opacity-80 sm:flex"
        >
          {"{ }"} harry-greentree
        </button>
        <ul
          ref={stripRef}
          className="flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none]"
        >
          {tabs.map((t) => {
            const on = t.id === active;
            return (
              <li key={t.id} data-tab={t.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => go(t.id)}
                  aria-current={on ? "location" : undefined}
                  className={`relative flex h-10 cursor-pointer items-center gap-2 border-r border-border px-4 transition-colors ${
                    on
                      ? "bg-background text-foreground before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-accent"
                      : "text-text-muted hover:text-foreground"
                  }`}
                >
                  <span className={`size-2 rounded-full ${t.dot}`} />
                  {t.file}
                  <X
                    aria-hidden="true"
                    className={`size-3.5 text-text-muted ${on ? "" : "invisible"}`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="hidden items-center gap-1 px-4 py-1 text-xs text-text-muted sm:flex">
        harry-greentree <ChevronRight className="size-3" aria-hidden="true" />{" "}
        src <ChevronRight className="size-3" aria-hidden="true" />
        <span className="text-foreground">{current.file}</span>
      </p>
    </nav>
  );
}

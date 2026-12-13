"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { openPalette } from "@/appearance/store";
import { navLinks } from "@/data/nav";
import { cn } from "@/utils/cn";
import { openCV } from "@/utils/openCV";

function TagLabel({ name }: Readonly<{ name: string }>) {
  return (
    <>
      <span className="text-text-muted">{"<"}</span>
      <span className="mx-1">{name}</span>
      <span className="text-text-muted">{" />"}</span>
    </>
  );
}

const desktopItem =
  "relative inline-flex min-h-(--tap) cursor-pointer items-center whitespace-nowrap rounded-md px-(--space-xs) text-step--1 text-accent-secondary transition-colors duration-(--dur-fast) hover:bg-surface0/60 hover:text-accent aria-[current]:text-accent after:absolute after:inset-x-(--space-xs) after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-accent after:opacity-0 after:transition-opacity aria-[current]:after:opacity-100";

const mobileItem =
  "flex min-h-12 w-full cursor-pointer items-center rounded-md px-(--space-s) text-left text-step-0 text-accent-secondary transition-colors duration-(--dur-fast) hover:bg-surface0 hover:text-accent aria-[current]:bg-surface0/60 aria-[current]:text-accent";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Border once the page scrolls (passive, only re-render on change).
  useEffect(() => {
    const onScroll = () => setScrolled(globalThis.scrollY > 8);
    onScroll();
    globalThis.addEventListener("scroll", onScroll, { passive: true });
    return () => globalThis.removeEventListener("scroll", onScroll);
  }, []);

  // Active section indicator.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const s of sections) observer.observe(s);
    return () => observer.disconnect();
  }, []);

  // Esc / outside click close the mobile menu.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    // Any in-page link click (menu rows, logo) closes the menu.
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest?.('a[href^="#"]')) setIsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("click", onClick);
    };
  }, [isOpen]);

  const handleDownloadCV = () => {
    openCV();
    setIsOpen(false);
  };
  const current = (href: string) =>
    active === href.slice(1) ? ("location" as const) : undefined;

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-40 h-(--nav-h) border-b bg-mantle/85 backdrop-blur-md transition-colors duration-(--dur-base)",
        scrolled || isOpen ? "border-surface1" : "border-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="container-x flex h-full items-center justify-between gap-(--space-s)"
      >
        <a
          href="#home"
          className="inline-flex min-h-(--tap) min-w-0 items-center gap-1 rounded-md text-step-1 font-bold whitespace-nowrap text-accent transition-opacity hover:opacity-80"
        >
          <span className="code-bracket">{"<"}</span>
          <span className="code-keyword">Harry Greentree</span>
          <span className="code-bracket">{" />"}</span>
        </a>

        <ul className="hidden items-center gap-(--space-3xs) lg:flex">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                aria-current={current(link.href)}
                className={desktopItem}
              >
                <TagLabel name={link.name} />
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={handleDownloadCV}
              aria-label="CV"
              className={desktopItem}
            >
              <TagLabel name="CV" />
            </button>
          </li>
          <li>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => openPalette("theme")}
              className={desktopItem}
            >
              <TagLabel name="Theme" />
            </button>
          </li>
        </ul>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setIsOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="grid size-(--tap) shrink-0 cursor-pointer place-items-center rounded-md text-accent transition-colors hover:bg-surface0 lg:hidden"
        >
          {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>

        <div
          id="mobile-menu"
          inert={!isOpen}
          className={cn(
            "absolute inset-x-0 top-full grid transition-[grid-template-rows,opacity] duration-(--dur-base) ease-(--ease-out) lg:hidden",
            isOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden">
            <ul className="border-b border-surface1 bg-mantle py-(--space-xs) shadow-[0_24px_48px_-24px_rgb(0_0_0/0.7)]">
              {navLinks.map((link) => (
                <li key={link.name} className="container-x">
                  <a
                    href={link.href}
                    aria-current={current(link.href)}
                    className={mobileItem}
                  >
                    <TagLabel name={link.name} />
                  </a>
                </li>
              ))}
              <li className="container-x">
                <button
                  type="button"
                  onClick={handleDownloadCV}
                  className={mobileItem}
                >
                  <TagLabel name="CV" />
                </button>
              </li>
              <li className="container-x">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => {
                    setIsOpen(false);
                    openPalette("theme");
                  }}
                  className={mobileItem}
                >
                  <TagLabel name="Theme" />
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <span
        aria-hidden="true"
        className="scroll-progress pointer-events-none absolute inset-x-0 -bottom-px h-0.5 bg-linear-to-r from-accent-secondary via-accent to-green"
      />
    </header>
  );
}

"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { openCV } from "@/utils/openCV";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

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
  "relative inline-flex min-h-11 items-center whitespace-nowrap rounded-md px-2 lg:px-3 text-sm text-accent-secondary hover:bg-background-selection/60 hover:text-accent aria-[current]:text-accent transition-colors cursor-pointer after:absolute after:inset-x-2 lg:after:inset-x-3 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-accent after:opacity-0 after:transition-opacity aria-[current]:after:opacity-100";

const mobileItem =
  "block w-full text-left px-4 py-3 rounded-lg text-accent-secondary hover:bg-background-selection hover:text-accent aria-[current]:bg-background-selection/60 aria-[current]:text-accent transition-colors font-medium cursor-pointer text-sm sm:text-base";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Border once the page scrolls (passive, only re-render on change).
  useEffect(() => {
    const onScroll = () => setScrolled(globalThis.scrollY > 20);
    onScroll();
    globalThis.addEventListener("scroll", onScroll, { passive: true });
    return () => globalThis.removeEventListener("scroll", onScroll);
  }, []);

  // Active section indicator.
  useEffect(() => {
    const sections = ["#home", ...navLinks.map((l) => l.href)]
      .map((href) => document.querySelector(href))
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
      if (!navRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [isOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  const handleDownloadCV = () => {
    openCV();
    setIsOpen(false);
  };
  const current = (href: string) =>
    active === href.slice(1) ? ("location" as const) : undefined;

  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled || isOpen
          ? "bg-background/95 backdrop-blur-lg border-border"
          : "bg-background/80 border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 lg:h-16">
          <button
            type="button"
            onClick={() => {
              document
                .querySelector("#home")
                ?.scrollIntoView({ behavior: "smooth" });
              setIsOpen(false);
            }}
            className="text-lg font-bold whitespace-nowrap text-accent hover:opacity-80 transition-opacity flex items-center gap-1 cursor-pointer"
          >
            <span className="code-bracket">{"<"}</span>
            <span className="code-keyword">Harry Greentree</span>
            <span className="code-bracket">{" />"}</span>
          </button>

          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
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
          </ul>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setIsOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="md:hidden p-2 rounded-lg hover:bg-background-lighter transition-colors text-accent"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        inert={!isOpen}
        className={`md:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="px-4 pt-2 pb-4 space-y-2 bg-background-lighter/95 backdrop-blur-lg border-t border-border">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  aria-current={current(link.href)}
                  className={mobileItem}
                >
                  <TagLabel name={link.name} />
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={handleDownloadCV}
                className={mobileItem}
              >
                <TagLabel name="CV" />
              </button>
            </li>
          </ul>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="scroll-progress pointer-events-none absolute inset-x-0 -bottom-px h-0.5 bg-linear-to-r from-accent-secondary via-accent to-green"
      />
    </nav>
  );
}

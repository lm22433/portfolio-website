"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/utils/cn";

export type Token = {
  text: string;
  className?: string;
};

export interface TypewriterCodeProps {
  tokens: Token[];
  typingSpeed?: number; // ms per character
  startDelay?: number; // ms before starting
  pauseAtEnd?: number; // ms pause before looping
  loop?: boolean;
  caret?: boolean;
  className?: string;
}

function renderTokens(tokens: Token[], shown: number) {
  let offset = 0;
  return tokens.map((t) => {
    const start = offset;
    offset += t.text.length;
    const n = Math.max(0, Math.min(t.text.length, shown - start));
    if (n === 0) return null;
    return (
      <span key={start} className={t.className || "text-foreground"}>
        {t.text.slice(0, n)}
      </span>
    );
  });
}

/**
 * Types code token by token. A hidden "sizer" copy of the finished code
 * reserves the final size from first paint, so typing never shifts layout.
 */
export default function TypewriterCode({
  tokens,
  typingSpeed = 24,
  startDelay = 250,
  pauseAtEnd = 1200,
  loop = false,
  caret = true,
  className,
}: TypewriterCodeProps) {
  const full = tokens.map((t) => t.text).join("");
  const total = full.length;
  const reduce = usePrefersReducedMotion();
  const [count, setCount] = useState(0);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLPreElement>(null);

  // Only animate while the editor is on screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting),
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || !inView) return;
    let delay = Math.max(typingSpeed, 8);
    let next = count + 1;
    if (count === 0) delay = startDelay;
    if (count >= total) {
      if (!loop) return;
      delay = pauseAtEnd;
      next = 0;
    }
    const t = globalThis.setTimeout(() => setCount(next), delay);
    return () => globalThis.clearTimeout(t);
  }, [count, inView, reduce, total, typingSpeed, startDelay, pauseAtEnd, loop]);

  const shown = reduce ? total : count;
  const done = shown >= total;
  const caretClass = cn(
    "code-cursor",
    !reduce && (done || shown === 0) && "code-cursor-blink",
  );

  return (
    <pre
      ref={ref}
      data-typed={done ? "done" : "typing"}
      className={cn("relative grid font-mono whitespace-pre", className)}
    >
      {/* One text node per token (same tokenisation as the visible code). */}
      <span className="sr-only">{tokens.map((t) => t.text)}</span>
      <span aria-hidden="true" className="invisible [grid-area:1/1]">
        {renderTokens(tokens, total)}
        {caret && <span className="code-cursor" />}
      </span>
      <span aria-hidden="true" className="[grid-area:1/1]">
        {renderTokens(tokens, shown)}
        {caret && <span className={caretClass} />}
      </span>
    </pre>
  );
}

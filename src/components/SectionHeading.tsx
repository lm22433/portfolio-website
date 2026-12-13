import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type SectionHeadingProps = {
  id: string;
  index?: string;
  title: string;
  level?: 2 | 3;
  comment?: ReactNode;
  className?: string;
};

/** Left-aligned, code-fold style heading: `01  < Title />  ────`. */
export default function SectionHeading({
  id,
  index,
  title,
  level = 2,
  comment,
  className,
}: Readonly<SectionHeadingProps>) {
  const Tag = level === 2 ? "h2" : "h3";
  return (
    <div className={cn("mb-(--space-xl)", className)}>
      <div className="flex items-center gap-(--space-s)">
        {index && (
          <span
            aria-hidden="true"
            className="self-start pt-[0.35em] text-step--1 text-overlay1 tabular-nums"
          >
            {index}
          </span>
        )}
        <Tag
          id={id}
          className={cn(
            "min-w-0 font-bold text-foreground",
            level === 2 ? "text-step-4 tracking-[-0.02em]" : "text-step-3",
          )}
        >
          <span className="code-bracket">{"< "}</span>
          <span className="code-keyword">{title}</span>
          <span className="code-bracket">{" />"}</span>
        </Tag>
        <span
          aria-hidden="true"
          className="h-px min-w-(--space-l) flex-1 bg-linear-to-r from-surface1 to-transparent"
        />
      </div>
      {comment && (
        <p className="mt-(--space-s) max-w-[68ch] text-step-0 text-subtext0">
          {comment}
        </p>
      )}
    </div>
  );
}

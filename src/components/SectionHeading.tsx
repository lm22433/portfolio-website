import type { ReactNode } from "react";

type SectionHeadingProps = {
  title: string;
  level?: 2 | 3;
  comment?: ReactNode;
};

/** Left-aligned, code-fold style heading: `< Title />  ────`. */
export default function SectionHeading({
  title,
  level = 2,
  comment,
}: Readonly<SectionHeadingProps>) {
  const Tag = level === 2 ? "h2" : "h3";
  return (
    <div className="mb-8 sm:mb-12">
      <div className="flex items-center gap-3 sm:gap-4">
        <Tag
          className={`min-w-0 font-bold text-foreground ${
            level === 2
              ? "text-[length:clamp(1.6875rem,1.375rem+1.3889vw,2.625rem)] leading-[1.15] tracking-[-0.02em]"
              : "text-[length:clamp(1.375rem,1.2083rem+0.7407vw,1.875rem)] leading-[1.2]"
          }`}
        >
          <span className="code-bracket">{"< "}</span>
          <span className="code-keyword">{title}</span>
          <span className="code-bracket">{" />"}</span>
        </Tag>
        <span
          aria-hidden="true"
          className="h-px min-w-6 flex-1 bg-linear-to-r from-border to-transparent"
        />
      </div>
      {comment && (
        <p className="mt-3 sm:mt-4 text-sm md:text-base text-text-muted">
          {comment}
        </p>
      )}
    </div>
  );
}

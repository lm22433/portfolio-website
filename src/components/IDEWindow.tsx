import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/utils/cn";

type IDEWindowProps = {
  title: string;
  showDots?: boolean;
  /** CSS colour for the active-tab bar, e.g. "var(--color-purple)". */
  accent?: string;
  className?: string;
  children?: ReactNode;
};

export function WindowHeader({
  title,
  showDots = true,
}: Readonly<{ title: string; showDots?: boolean }>) {
  return (
    <div className="window-header">
      {showDots && (
        <div className="window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      )}
      <div className="window-tab">
        <span>{title}</span>
      </div>
    </div>
  );
}

export default function IDEWindow({
  title,
  showDots = true,
  accent,
  className,
  children,
}: Readonly<IDEWindowProps>) {
  const style = accent
    ? ({ "--tab-accent": accent } as CSSProperties)
    : undefined;
  return (
    <div className={cn("window", className)} style={style}>
      <WindowHeader title={title} showDots={showDots} />
      {children}
    </div>
  );
}

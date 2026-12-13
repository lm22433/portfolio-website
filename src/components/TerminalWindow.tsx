import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/utils/cn";
import { WindowHeader } from "./IDEWindow";

type TerminalWindowProps = {
  title?: string;
  showDots?: boolean;
  className?: string;
  children?: ReactNode;
};

export default function TerminalWindow({
  title = "terminal",
  showDots = true,
  className,
  children,
}: Readonly<TerminalWindowProps>) {
  return (
    <div
      className={cn("window window--terminal", className)}
      style={{ "--tab-accent": "var(--color-green)" } as CSSProperties}
    >
      <WindowHeader title={title} showDots={showDots} />
      <div className="window-body">{children}</div>
    </div>
  );
}

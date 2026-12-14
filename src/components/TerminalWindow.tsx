import type { CSSProperties, ReactNode } from "react";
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
      className={
        className
          ? `window window--terminal ${className}`
          : "window window--terminal"
      }
      style={{ "--tab-accent": "var(--color-green)" } as CSSProperties}
    >
      <WindowHeader title={title} showDots={showDots} />
      <div className="terminal-content">{children}</div>
    </div>
  );
}

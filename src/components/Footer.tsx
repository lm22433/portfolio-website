import { Github, Linkedin, Mail } from "lucide-react";
import {
  FontButton,
  ThemeButton,
} from "@/components/appearance/AppearanceButtons";
import { navLinks } from "@/data/nav";
import { cn } from "@/utils/cn";

const social =
  "grid size-(--tap) place-items-center rounded-md border transition-colors duration-(--dur-fast)";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-surface1 bg-crust">
      <div className="container-x py-(--space-2xl)">
        <div className="grid gap-(--space-l) sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-(--space-xs) sm:col-span-2 md:col-span-1">
            <a
              href="#home"
              className="inline-flex min-h-(--tap) items-center gap-1 rounded-md text-step-1 font-bold text-accent transition-opacity hover:opacity-80"
            >
              <span className="code-bracket">{"<"}</span>
              <span className="code-keyword">Harry Greentree</span>
              <span className="code-bracket">{" />"}</span>
            </a>
            <p className="max-w-[40ch] text-step-0 text-text-muted">
              <span className="code-comment">{"// "}</span>
              <span className="text-foreground">
                Building innovative digital experiences with passion and
                precision.
              </span>
            </p>
          </div>

          <div className="space-y-(--space-2xs)">
            <h3 className="text-step-0 font-bold text-accent">
              <span className="code-keyword">const</span>{" "}
              <span className="code-variable">quickLinks</span>
            </h3>
            <nav aria-label="Footer">
              <ul>
                {navLinks.map((link, index) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-(--tap) items-center rounded-md text-step-0 text-subtext0 transition-colors duration-(--dur-fast) hover:text-green"
                    >
                      <span className="mr-2 text-overlay2 tabular-nums">
                        {index + 1}.
                      </span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="space-y-(--space-xs)">
            <h3 className="text-step-0 font-bold text-accent">
              <span className="code-keyword">const</span>{" "}
              <span className="code-variable">social</span>
            </h3>
            <div className="flex gap-(--space-xs)">
              <a
                href="https://github.com/lm22433/"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  social,
                  "border-green/60 text-green hover:border-green hover:bg-green/10",
                )}
                aria-label="GitHub"
              >
                <Github className="size-5" />
              </a>
              <a
                href="https://linkedin.com/in/harrygreentree/"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  social,
                  "border-blue/60 text-blue hover:border-blue hover:bg-blue/10",
                )}
                aria-label="LinkedIn"
              >
                <Linkedin className="size-5" />
              </a>
              <a
                href="mailto:harrygreentree@icloud.com"
                className={cn(
                  social,
                  "border-purple/60 text-purple hover:border-purple hover:bg-purple/10",
                )}
                aria-label="Email"
              >
                <Mail className="size-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-(--space-xl) flex flex-col gap-(--space-xs) border-t border-surface1 pt-(--space-m) text-step--1 md:flex-row md:justify-between">
          <p className="flex flex-wrap items-center gap-1 text-text-muted">
            <span className="code-comment">{"/* "}</span>
            <span>© {currentYear} Harry Greentree. All rights reserved.</span>
            <span className="code-comment">{" */"}</span>
          </p>
          <div className="flex flex-col gap-1 md:items-end">
            <p className="text-text-muted">
              <span className="code-comment">{"// "}</span>
              <span className="text-foreground">Made with </span>
              <span className="text-green">Next.js</span>
              <span className="text-foreground"> + </span>
              <span className="text-blue">TailwindCSS</span>
            </p>
            <div className="-mx-(--space-xs) flex flex-wrap items-center gap-x-(--space-s) md:justify-end">
              <p className="hidden px-(--space-xs) text-text-muted md:block">
                esc or ctrl + shift + p — command line
              </p>
              <FontButton />
              <ThemeButton />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

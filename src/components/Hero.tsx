"use client";

import {
  Code2,
  Download,
  GithubIcon,
  LinkedinIcon,
  Mail,
  Zap,
} from "lucide-react";
import type { CSSProperties } from "react";
import { cn } from "@/utils/cn";
import { openCV } from "@/utils/openCV";
import IDEWindow from "./IDEWindow";
import TypewriterCode, { type Token } from "./TypewriterCode";

const developerTokens: Token[] = [
  { text: "const ", className: "code-keyword" },
  { text: "developer ", className: "text-foreground" },
  { text: "= ", className: "code-bracket" },
  { text: "{\n", className: "code-bracket" },

  { text: "  name", className: "code-function" },
  { text: ":", className: "code-bracket" },
  { text: ' "Harry Greentree"', className: "code-string" },
  { text: ",\n", className: "code-bracket" },

  { text: "  age", className: "code-function" },
  { text: ":", className: "code-bracket" },
  { text: " 22", className: "code-number" },
  { text: ",\n", className: "code-bracket" },

  { text: "  location", className: "code-function" },
  { text: ":", className: "code-bracket" },
  { text: ' "Bristol, UK"', className: "code-string" },
  { text: ",\n", className: "code-bracket" },

  { text: "  role", className: "code-function" },
  { text: ":", className: "code-bracket" },
  { text: ' "Software Engineer"', className: "code-string" },
  { text: ",\n", className: "code-bracket" },

  { text: "  interests", className: "code-function" },
  { text: ":", className: "code-bracket" },
  { text: " [\n", className: "text-foreground" },

  { text: '    "Programming"', className: "code-string" },
  { text: ",\n", className: "code-bracket" },
  { text: '    "Gaming"\n', className: "code-string" },

  { text: "  ]\n", className: "text-foreground" },
  { text: "}", className: "code-bracket" },
  { text: ";", className: "code-bracket" },
];

const lineNumbers = Array.from(
  {
    length: developerTokens
      .map((t) => t.text)
      .join("")
      .split("\n").length,
  },
  (_, i) => i + 1,
);

const boot = (i: number) => ({ "--i": i }) as CSSProperties;

const cta =
  "inline-flex min-h-(--tap) cursor-pointer items-center justify-center gap-(--space-2xs) rounded-md border-2 px-(--space-s) text-step--1 font-bold transition-[background-color,border-color,color,translate] duration-(--dur-fast) active:translate-y-px";

const social =
  "grid size-(--tap) place-items-center rounded-md border transition-colors duration-(--dur-fast)";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative isolate flex min-h-svh items-center overflow-x-clip pt-[calc(var(--nav-h)+var(--space-xl))] pb-(--space-2xl)"
    >
      <div
        aria-hidden="true"
        className="bg-dotgrid pointer-events-none absolute inset-0 -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-[5%] -z-10 size-[min(60vw,36rem)] rounded-full bg-purple/10 blur-3xl"
      />

      <div className="container-x grid items-center gap-(--space-2xl) lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <h1
            id="home-title"
            style={boot(0)}
            className="boot text-step-5 font-bold tracking-[-0.02em] text-accent"
          >
            Harry
            <br className="hidden sm:block" /> Greentree
          </h1>

          <p
            style={boot(1)}
            className="boot mt-(--space-s) text-step-1 font-bold text-blue"
          >
            <span className="code-bracket">{"{ "}</span>
            <span className="code-class">Software Engineer</span>
            <span className="code-bracket">{" }"}</span>
          </p>

          <div
            style={boot(2)}
            className="boot mt-(--space-m) max-w-[60ch] space-y-(--space-3xs) [&>p]:pl-[3ch] [&>p]:-indent-[3ch] text-step-0 text-text-muted"
          >
            <p>
              <span className="code-comment">{`// `}</span>
              <span className="text-foreground">
                Crafting beautiful, functional digital solutions
              </span>
            </p>
            <p>
              <span className="code-comment">{`// `}</span>
              <span className="text-foreground">
                Full-stack developer specializing in modern web technologies
              </span>
            </p>
          </div>

          <div
            style={boot(3)}
            className="boot mt-(--space-l) flex flex-wrap gap-(--space-xs)"
          >
            <a
              href="#projects"
              className={cn(
                cta,
                "basis-full border-accent bg-accent text-crust hover:border-accent/85 hover:bg-accent/85 min-[30rem]:basis-auto",
              )}
            >
              <Code2 className="size-4 shrink-0" aria-hidden="true" />
              View My Work
            </a>
            <button
              type="button"
              onClick={() => openCV()}
              className={cn(
                cta,
                "flex-1 border-blue/80 text-blue hover:border-blue hover:bg-blue/10 min-[30rem]:flex-none",
              )}
            >
              <Download className="size-4 shrink-0" aria-hidden="true" />
              Download CV
            </button>
            <a
              href="#contact"
              className={cn(
                cta,
                "flex-1 border-pink/70 text-pink hover:border-pink hover:bg-pink/10 min-[30rem]:flex-none",
              )}
            >
              <Zap className="size-4 shrink-0" aria-hidden="true" />
              Get In Touch
            </a>
          </div>

          <div
            style={boot(4)}
            className="boot mt-(--space-m) flex gap-(--space-xs)"
          >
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
              <GithubIcon className="size-5" />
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
              <LinkedinIcon className="size-5" />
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

        <div
          style={boot(5)}
          className="boot w-full max-w-[36rem] min-w-0 justify-self-start md:max-w-none lg:max-w-[36rem] lg:justify-self-end"
        >
          <IDEWindow
            title="developer.ts"
            accent="var(--color-yellow)"
            className="shadow-[0_1px_0_0_rgb(255_255_255/0.03)_inset,0_40px_80px_-40px_color-mix(in_srgb,var(--color-purple)_35%,transparent)]"
          >
            <div className="window-body grid grid-cols-[auto_minmax(0,1fr)] gap-(--space-s) leading-[1.75]">
              <ol
                aria-hidden="true"
                className="select-none border-r border-surface0 pr-(--space-s) text-right text-overlay2 tabular-nums"
              >
                {lineNumbers.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ol>
              <TypewriterCode
                className="overflow-x-auto leading-[inherit]"
                typingSpeed={16}
                startDelay={500}
                pauseAtEnd={1000}
                loop={true}
                tokens={developerTokens}
              />
            </div>
          </IDEWindow>
        </div>
      </div>
    </section>
  );
}

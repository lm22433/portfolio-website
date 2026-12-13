import { Award } from "lucide-react";
import {
  awards,
  education,
  experience,
  focus,
  technologies,
} from "@/data/about";
import IDEWindow from "./IDEWindow";
import SectionHeading from "./SectionHeading";
import TerminalWindow from "./TerminalWindow";

function BioWindow() {
  return (
    <IDEWindow
      title="bio.md"
      accent="var(--color-blue)"
      className="reveal h-full"
    >
      <div className="window-body space-y-(--space-s)">
        <div>
          <span className="text-blue">#</span>
          <span className="text-foreground"> About Me</span>
        </div>

        <p className="max-w-[68ch] text-foreground">
          I am a software engineer interested in systems, graphics,
          high-performance computing, and full-stack tools. I like work where
          implementation details matter: performance, reliability,
          accessibility, and clear developer experience.
        </p>

        <div>
          <span className="text-blue">##</span>
          <span className="text-foreground"> Focus</span>
        </div>

        <ul className="space-y-(--space-3xs)">
          {focus.map((item) => (
            <li key={item} className="pl-[2ch] -indent-[2ch]">
              <span className="text-blue">-</span>
              <span className="text-foreground"> {item}</span>
            </li>
          ))}
        </ul>
      </div>
    </IDEWindow>
  );
}

function TechnologiesWindow() {
  return (
    <IDEWindow
      title="technologies.ts"
      accent="var(--color-pink)"
      className="reveal h-full"
    >
      <div className="window-body space-y-(--space-3xs)">
        <div className="mb-(--space-xs)">
          <span className="code-comment">{"/* "}</span>
          <span className="code-comment">
            Tools and languages used across project, teaching, and systems work
          </span>
          <span className="code-comment">{" */"}</span>
        </div>
        <div>
          <span className="code-keyword">const</span>
          <span className="text-foreground"> technologies </span>
          <span className="code-bracket">=</span>
          <span className="text-foreground"> </span>
          <span className="code-bracket">{"{"}</span>
        </div>

        {technologies.map((group, index) => (
          <div key={group.category} className="pl-[4ch] -indent-[2ch]">
            <span className="code-string">"{group.category}"</span>
            <span className="code-bracket">: </span>
            <span className="text-foreground">[</span>
            {group.items.map((item, itemIndex) => (
              <span key={item}>
                <span className="code-string whitespace-nowrap">"{item}"</span>
                {itemIndex < group.items.length - 1 && (
                  <span className="code-bracket">, </span>
                )}
              </span>
            ))}
            <span className="text-foreground">]</span>
            {index < technologies.length - 1 && (
              <span className="code-bracket">,</span>
            )}
          </div>
        ))}

        <div>
          <span className="code-bracket">{"}"}</span>
          <span className="code-bracket">;</span>
        </div>
      </div>
    </IDEWindow>
  );
}

function Prompt({ file }: Readonly<{ file: string }>) {
  return (
    <div className="terminal-line">
      <span className="terminal-prompt">$</span>
      <span className="terminal-command">cat</span>
      <span className="terminal-argument"> {file}</span>
    </div>
  );
}

function IdlePrompt() {
  return (
    <div className="terminal-line mt-(--space-s)">
      <span className="terminal-prompt">$</span>
      <span className="terminal-cursor" />
    </div>
  );
}

function JourneyWindows() {
  return (
    <div className="grid items-start gap-(--space-l) lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <TerminalWindow
        title="education"
        className="reveal lg:sticky lg:top-[calc(var(--nav-h)+var(--space-m))]"
      >
        <Prompt file="education.md" />
        {education.map((entry) => (
          <div key={entry.title} className="mt-(--space-s)">
            <div className="terminal-line">
              <span className="terminal-directory">{entry.title}</span>
              <span className="terminal-muted"> | {entry.date}</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-file">{entry.detail}</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-success">{entry.outcome}</span>
            </div>
            {entry.highlights.map((highlight) => (
              <div key={highlight} className="terminal-line">
                <span className="terminal-tree-branch">-</span>
                <span className="terminal-file"> {highlight}</span>
              </div>
            ))}
          </div>
        ))}
        <IdlePrompt />
      </TerminalWindow>

      <TerminalWindow title="experience" className="reveal">
        <Prompt file="experience.md" />
        {experience.map((entry) => (
          <div key={entry.role} className="mt-(--space-s)">
            <div className="terminal-line">
              <span className="terminal-directory">{entry.role}</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-file">{entry.organization}</span>
              <span className="terminal-muted"> | {entry.date}</span>
            </div>
            {entry.highlights.map((highlight) => (
              <div
                key={highlight}
                className="terminal-line pl-[2ch] -indent-[2ch]"
              >
                <span className="terminal-tree-branch">-</span>
                <span className="terminal-file"> {highlight}</span>
              </div>
            ))}
          </div>
        ))}
        <IdlePrompt />
      </TerminalWindow>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-mantle py-(--space-3xl)"
    >
      <div className="container-x">
        <SectionHeading id="about-title" index="01" title="About Me" />

        <div className="grid gap-(--space-l) lg:grid-cols-2">
          <BioWindow />
          <TechnologiesWindow />
        </div>

        <div className="mt-(--space-2xl)">
          <SectionHeading
            id="journey-title"
            level={3}
            title="Education & Experience"
          />
          <JourneyWindows />
        </div>

        <div className="mt-(--space-2xl)">
          <SectionHeading id="awards-title" level={3} title="Awards" />
          <ul className="grid gap-(--space-m) [grid-template-columns:repeat(auto-fill,minmax(min(100%,20rem),1fr))]">
            {awards.map((award, index) => (
              <li key={`${award.title}_${award.date}`} className="reveal">
                <IDEWindow
                  showDots={false}
                  title={`award_${index + 1}.ts`}
                  className="h-full hover:border-accent/60"
                >
                  <div className="window-body flex flex-col gap-(--space-2xs)">
                    <Award
                      className="mb-(--space-2xs) size-7 text-accent"
                      aria-hidden="true"
                    />
                    <h4 className="text-step-0 font-bold text-foreground">
                      {award.title}
                    </h4>
                    <p className="text-step--1 text-subtext0">{award.issuer}</p>
                    <time className="mt-auto text-step--2 text-overlay2">
                      {award.date}
                    </time>
                  </div>
                </IDEWindow>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

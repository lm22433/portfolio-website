"use client";

import {
  Code2,
  FileText,
  GithubIcon,
  LinkedinIcon,
  Mail,
  Send,
} from "lucide-react";
import { openCV } from "@/utils/openCV";
import IDEWindow from "./IDEWindow";
import TypewriterCode from "./TypewriterCode";

const button =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap px-5 py-3 rounded-lg border-2 font-medium text-sm transition-colors cursor-pointer";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    document.querySelector(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-svh flex items-center px-4 sm:px-6 lg:px-8 pt-24 pb-16"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <div className="space-y-6 animate-fade-in-up">
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-accent tracking-tight">
                Harry Greentree
              </h1>
              <p className="text-base md:text-lg font-medium">
                <span className="code-bracket">{"{ "}</span>
                <span className="code-class">
                  Graduate Software Engineer @ Graphcore
                </span>
                <span className="code-bracket">{" }"}</span>
              </p>
            </div>

            <div className="space-y-1.5 text-sm md:text-base leading-relaxed">
              <p>
                <span className="code-comment">{"// "}</span>
                Software Infrastructure (DevOps) at Graphcore
              </p>
              <p>
                <span className="code-comment">{"// "}</span>
                First Class MEng Computer Science, University of Bristol
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection("#projects")}
                className={`${button} border-accent text-accent hover:bg-accent/10`}
              >
                <Code2 className="w-4 h-4" aria-hidden />
                View my work
              </button>
              <button
                type="button"
                onClick={() => openCV()}
                className={`${button} border-blue text-blue hover:bg-blue/10`}
              >
                <FileText className="w-4 h-4" aria-hidden />
                View CV
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("#contact")}
                className={`${button} border-pink text-pink hover:bg-pink/10`}
              >
                <Send className="w-4 h-4" aria-hidden />
                Get in touch
              </button>
            </div>

            <div className="flex gap-4 pt-2">
              <a
                href="https://github.com/lm22433/"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-3 rounded-lg border border-green/50 text-green hover:bg-green/10 hover:border-green transition-all duration-300"
                aria-label="GitHub"
              >
                <GithubIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://linkedin.com/in/harrygreentree/"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-3 rounded-lg border border-blue/50 text-blue hover:bg-blue/10 hover:border-blue transition-all duration-300"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="mailto:harrygreentree@icloud.com"
                className="group p-3 rounded-lg border border-purple/50 text-purple hover:bg-purple/10 hover:border-purple transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          <div className="hidden sm:block">
            <IDEWindow title="developer.ts" accent="var(--color-yellow)">
              <div className="p-5 sm:p-6 text-sm overflow-x-auto">
                <TypewriterCode
                  className="leading-6"
                  typingSpeed={16}
                  startDelay={400}
                  tokens={[
                    { text: "const ", className: "code-keyword" },
                    { text: "developer ", className: "text-foreground" },
                    { text: "= ", className: "code-bracket" },
                    { text: "{\n", className: "code-bracket" },

                    { text: "  name", className: "code-function" },
                    { text: ":", className: "code-bracket" },
                    { text: ' "Harry Greentree"', className: "code-string" },
                    { text: ",\n", className: "code-bracket" },

                    { text: "  role", className: "code-function" },
                    { text: ":", className: "code-bracket" },
                    {
                      text: ' "Graduate Software Engineer"',
                      className: "code-string",
                    },
                    { text: ",\n", className: "code-bracket" },

                    { text: "  company", className: "code-function" },
                    { text: ":", className: "code-bracket" },
                    { text: ' "Graphcore"', className: "code-string" },
                    { text: ",\n", className: "code-bracket" },

                    { text: "  team", className: "code-function" },
                    { text: ":", className: "code-bracket" },
                    {
                      text: ' "Software Infrastructure"',
                      className: "code-string",
                    },
                    { text: ",\n", className: "code-bracket" },

                    { text: "  location", className: "code-function" },
                    { text: ":", className: "code-bracket" },
                    {
                      text: ' "Bristol / Southampton, UK"',
                      className: "code-string",
                    },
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
                  ]}
                />
              </div>
            </IDEWindow>
          </div>
        </div>
      </div>
    </section>
  );
}

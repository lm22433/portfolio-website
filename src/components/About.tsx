"use client";

import IDEWindow from "./IDEWindow";
import SectionHeading from "./SectionHeading";
import TerminalWindow from "./TerminalWindow";

export default function About() {
  const awards = [
    {
      title: "Fintan Darragah Prize",
      issuer: "University of Bristol",
      date: "Jul 2026",
      description:
        "Exceptional contribution to the life of the School of Computer Science",
    },
    {
      title: "Best Computer Architecture Project Prize",
      issuer: "University of Bristol",
    },
    {
      title: "Highest Group Project Mark in Year 3 on the MEng Programme",
      issuer: "University of Bristol",
      date: "Sep 2025",
      description: "Shifting Sands",
    },
    {
      title: "HPC Student Prize Award Runner-Up",
      issuer: "University of Bristol & Numerical Algorithms Group (NAG)",
      date: "Jul 2025",
    },
    {
      title: 'CSS GameJam "People\'s Choice" Award',
      issuer: "University of Bristol Computer Science Society (CSS)",
      date: "Oct 2024",
    },
    {
      title: "Highest Software Engineering Project Mark in Year 2",
      issuer: "University of Bristol",
      date: "Sep 2024",
    },
    {
      title: 'CSS BrisHack "Best Wearable Tech" Award',
      issuer: "University of Bristol Computer Science Society (CSS)",
      date: "Feb 2024",
    },
    {
      title: 'CSS GameJam "Best Narrative" Award',
      issuer: "University of Bristol Computer Science Society (CSS)",
      date: "Oct 2023",
    },
  ];

  return (
    <section
      id="about"
      className="min-h-screen py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="About Me"
          comment={
            <>
              <span className="code-comment">{"// "}</span>
              <span className="text-foreground">
                A bit about me and the technologies I work with
              </span>
            </>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          <IDEWindow title="bio.md" accent="var(--color-blue)">
            <div className="p-6 font-mono text-sm">
              <div className="space-y-1">
                <div>
                  <span className="text-blue">#</span>
                  <span className="text-foreground"> About Me</span>
                </div>

                <div className="pl-0">
                  <span className="text-foreground">
                    I'm a passionate full-stack developer creating beautiful,
                    functional, and user-friendly applications. I focus on
                    performance, accessibility, and developer experience.
                  </span>
                </div>

                <div className="mt-2">
                  <span className="text-blue">##</span>
                  <span className="text-foreground"> Focus</span>
                </div>

                <div>
                  <span className="text-blue">-</span>
                  <span className="text-foreground">
                    {" "}
                    Building modern web applications
                  </span>
                </div>
                <div>
                  <span className="text-blue">-</span>
                  <span className="text-foreground">
                    {" "}
                    Performance, scalability, and great UX
                  </span>
                </div>
                <div>
                  <span className="text-blue">-</span>
                  <span className="text-foreground">
                    {" "}
                    Collaboration, mentorship, and clear communication
                  </span>
                </div>

                <div className="mt-2">
                  <span className="text-foreground">Current stack: </span>
                  <span className="code-bracket">`</span>
                  <span className="code-string">Next.js</span>
                  <span className="code-bracket">`</span>
                  <span className="text-foreground">, </span>
                  <span className="code-bracket">`</span>
                  <span className="code-string">TypeScript</span>
                  <span className="code-bracket">`</span>
                  <span className="text-foreground">, </span>
                  <span className="code-bracket">`</span>
                  <span className="code-string">Tailwind CSS</span>
                  <span className="code-bracket">`</span>
                </div>
              </div>
            </div>
          </IDEWindow>

          <IDEWindow title="technologies.ts" accent="var(--color-pink)">
            <div className="p-6 font-mono text-sm">
              <div className="space-y-1">
                <div className="mb-2">
                  <span className="code-comment">{"/* "}</span>
                  <span className="code-comment">
                    Proficient across a broad range of software tools,
                    frameworks, and programming languages
                  </span>
                  <span className="code-comment">{" */"}</span>
                </div>
                <div>
                  <span className="code-keyword">const</span>
                  <span className="text-foreground"> technologies </span>
                  <span className="code-bracket">=</span>
                  <span className="text-foreground"> </span>
                  <span className="code-bracket">{`{`}</span>
                </div>

                <div className="pl-4 space-y-1">
                  <div>
                    <span className="code-string">"Programming Languages"</span>
                    <span className="code-bracket">:</span>
                    <span className="text-foreground"> [</span>
                    <span className="code-string">"C"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string"> "C++"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string"> "C#"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string"> "Java"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string"> "Python"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string"> "Go"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string"> "Rust"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string"> "Haskell"</span>
                    <span className="text-foreground">]</span>
                    <span className="code-bracket">,</span>
                  </div>
                  <div>
                    <span className="code-string">"Web Development"</span>
                    <span className="code-bracket">:</span>
                    <span className="text-foreground"> [</span>
                    <span className="code-string">"HTML"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string"> "CSS"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string"> "JavaScript"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string"> "TypeScript"</span>
                    <span className="text-foreground">]</span>
                    <span className="code-bracket">,</span>
                  </div>
                  <div>
                    <span className="code-string">"Frameworks"</span>
                    <span className="code-bracket">:</span>
                    <span className="text-foreground"> [</span>
                    <span className="code-string">"Spring Boot"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string">" React"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string"> "Next.js"</span>
                    <span className="text-foreground">]</span>
                    <span className="code-bracket">,</span>
                  </div>
                  <div>
                    <span className="code-string">"Databases"</span>
                    <span className="code-bracket">:</span>
                    <span className="text-foreground"> [</span>
                    <span className="code-string">"PostgreSQL"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string"> "MySQL"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string"> "MongoDB"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string"> "Redis"</span>
                    <span className="text-foreground">]</span>
                    <span className="code-bracket">,</span>
                  </div>
                  <div>
                    <span className="code-string">
                      "DevOps & Containerisation"
                    </span>
                    <span className="code-bracket">:</span>
                    <span className="text-foreground"> [</span>
                    <span className="code-string">"Git"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string"> "Docker"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string"> "Microsoft Azure"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string"> "Amazon Web Services"</span>
                    <span className="code-bracket">,</span>
                    <span className="code-string"> "GitHub Actions"</span>
                    <span className="text-foreground">]</span>
                  </div>
                </div>

                <div>
                  <span className="code-bracket">{`}`}</span>
                  <span className="code-bracket">;</span>
                </div>
              </div>
            </div>
          </IDEWindow>
        </div>

        <SectionHeading
          title="Education & Experience"
          level={3}
          comment={
            <>
              <span className="code-comment">{"// "}</span>
              <span className="text-foreground">
                Where I have studied and worked
              </span>
            </>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          <TerminalWindow title="bash">
            <div className="terminal-line">
              <span className="terminal-prompt">$</span>
              <span className="terminal-command">eza</span>
              <span className="terminal-flag"> --tree</span>
              <span className="terminal-argument"> education</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-muted">.</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">├──</span>
              <span className="terminal-directory"> University of Bristol</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   ├──</span>
              <span className="terminal-file"> MEng Computer Science |</span>
              <span className="terminal-muted"> Sep 2022 - Jul 2026</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   │   </span>
              <span className="terminal-success">
                Expected First Class Honours
              </span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   ├──</span>
              <span className="terminal-keyword">Year 2 Modules</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   │   ├──</span>
              <span className="terminal-file">
                {" "}
                Software Engineering Project
              </span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   │   ├──</span>
              <span className="terminal-file"> Algorithms II</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   │   ├──</span>
              <span className="terminal-file">
                {" "}
                Programming Languages & Computation
              </span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   │   ├──</span>
              <span className="terminal-file"> Concurrent & Distributed Programming</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   │   ├──</span>
              <span className="terminal-file">
                {" "}
                Data-Driven Computer Science
              </span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   │   ├──</span>
              <span className="terminal-file"> Interaction & Society</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   │   └──</span>
              <span className="terminal-file">
                {" "}
                Security & Operating Systems
              </span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   ├──</span>
              <span className="terminal-keyword">Year 3 Modules</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   │   ├──</span>
              <span className="terminal-file"> Machine Learning</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   │   ├──</span>
              <span className="terminal-file"> Computer Graphics</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   │   ├──</span>
              <span className="terminal-file"> Algorithms III</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   │   ├──</span>
              <span className="terminal-file"> Types & Lambda Calculus</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   │   ├──</span>
              <span className="terminal-file"> High-Performance Computing</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   │   └──</span>
              <span className="terminal-file"> Team Project</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   └──</span>
              <span className="terminal-keyword">Year 4 Modules</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│       ├──</span>
              <span className="terminal-file"> Applied Deep Learning</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│       ├──</span>
              <span className="terminal-file"> Advanced Visual AI</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│       ├──</span>
              <span className="terminal-file">
                {" "}
                Systems & Software Security
              </span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│       ├──</span>
              <span className="terminal-file">
                {" "}
                Internet Economics & Financial Technology
              </span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│       ├──</span>
              <span className="terminal-file">
                {" "}
                Advanced Computer Architecture
              </span>
            </div>
            <div className="terminal-line">

              <span className="terminal-tree-branch">│       └──</span>
              <span className="terminal-file"> Final Dissertation Project</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">├──</span>
              <span className="terminal-directory">
                {" "}
                Barton Peveril Sixth Form College
              </span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│   └──</span>
              <span className="terminal-file"> A-Levels |</span>
              <span className="terminal-muted"> Sep 2020 - Jul 2022</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│       ├──</span>
              <span className="terminal-file"> Biology (A)</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│       ├──</span>
              <span className="terminal-file"> Chemistry (B)</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│       ├──</span>
              <span className="terminal-file"> Maths (A)</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">│       └──</span>
              <span className="terminal-file"> AS Further Maths (A)</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">└──</span>
              <span className="terminal-directory">
                {" "}
                Oasis Academy Mayfield
              </span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">    └──</span>
              <span className="terminal-file"> GCSEs |</span>
              <span className="terminal-muted"> Sep 2015 - Jul 2020</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">        ├──</span>
              <span className="terminal-number"> 7</span>
              <span className="terminal-file"> × Grade 9</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">        ├──</span>
              <span className="terminal-number"> 1</span>
              <span className="terminal-file"> × Grade 8</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">        └──</span>
              <span className="terminal-number"> 1</span>
              <span className="terminal-file"> × Grade 7</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-prompt">$</span>
              <span className="terminal-cursor" />
            </div>
          </TerminalWindow>

          <TerminalWindow title="bash">
            <div className="terminal-line">
              <span className="terminal-prompt">$</span>
              <span className="terminal-command">eza</span>
              <span className="terminal-flag"> --tree</span>
              <span className="terminal-argument"> experience</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-muted">.</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">├──</span>
              <span className="terminal-directory"> Junior Developer</span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">├──</span>
              <span className="terminal-directory">
                {" "}
                Graduate Teacher Level 2
              </span>
            </div>
            <div className="terminal-line">
              <span className="terminal-tree-branch">└──</span>
              <span className="terminal-directory">
                {" "}
                Graduate Teacher Level 1
              </span>
            </div>
            <div className="terminal-line">
              <span className="terminal-prompt">$</span>
              <span className="terminal-cursor" />
            </div>
          </TerminalWindow>
        </div>

        <SectionHeading
          title="Awards"
          level={3}
          comment={
            <>
              <span className="code-comment">{"// "}</span>
              <span className="text-foreground">
                Prizes and recognition from university, game jams and hackathons
              </span>
            </>
          }
        />

        <TerminalWindow title="bash" className="mb-12">
          <div className="terminal-line">
            <span className="terminal-prompt">$</span>
            <span className="terminal-command">cat</span>
            <span className="terminal-argument"> awards.log</span>
          </div>
          <ul className="my-2 space-y-3">
            {awards.map((award) => (
              <li key={award.title} className="flex gap-4">
                <span className="text-text-muted shrink-0 w-[8ch]">
                  {award.date}
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-foreground">
                    {award.title}
                  </span>
                  <span className="block text-sm text-text-muted">
                    {award.description
                      ? `${award.description} · ${award.issuer}`
                      : award.issuer}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <div className="terminal-line">
            <span className="terminal-prompt">$</span>
            <span className="terminal-cursor" />
          </div>
        </TerminalWindow>
      </div>
    </section>
  );
}

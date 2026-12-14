"use client";

import IDEWindow from "./IDEWindow";
import SectionHeading from "./SectionHeading";
import TerminalWindow from "./TerminalWindow";

const technologies: Array<[string, string[]]> = [
  ["Languages", ["C", "C++", "C#", "Java", "Python", "Go", "Rust", "Haskell"]],
  [
    "DevOps",
    [
      "Git",
      "Docker",
      "GitHub Actions",
      "Microsoft Azure",
      "Amazon Web Services",
    ],
  ],
  ["HPC", ["OpenMP", "MPI", "CUDA", "OpenCL"]],
  ["Web", ["HTML", "CSS", "JavaScript", "TypeScript"]],
  [
    "Frameworks",
    [
      "Spring Boot",
      "Django",
      "Express",
      "NestJS",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  ],
  ["Databases", ["PostgreSQL", "MySQL", "MongoDB", "Redis"]],
];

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
            <div className="p-5 sm:p-6 text-sm leading-relaxed space-y-4">
              <p>
                <span className="text-blue"># </span>
                About Me
              </p>
              <p>
                I'm a Graduate Software Engineer in the Software Infrastructure
                (DevOps) team at Graphcore. I graduated from the University of
                Bristol in July 2026 with a First Class MEng in Computer
                Science.
              </p>
              <div>
                <p className="mb-1">
                  <span className="text-blue">## </span>
                  Focus
                </p>
                <ul className="space-y-1">
                  {[
                    "Software infrastructure and DevOps",
                    "High-performance and parallel computing",
                  ].map((item) => (
                    <li key={item}>
                      <span className="text-blue">- </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </IDEWindow>

          <TerminalWindow title="bash">
            <div className="terminal-line">
              <span className="terminal-prompt">$</span>
              <span className="terminal-command">neofetch</span>
            </div>
            <div className="mt-3 font-bold">
              <span className="text-green">harry</span>
              <span className="text-foreground">@</span>
              <span className="text-blue">portfolio-website</span>
            </div>
            <div aria-hidden="true" className="text-text-muted">
              -----------------------
            </div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
              {technologies.map(([category, items]) => (
                <div key={category} className="contents">
                  <dt className="font-bold text-yellow">{category}:</dt>
                  <dd className="text-foreground">{items.join(", ")}</dd>
                </div>
              ))}
            </dl>
            <div aria-hidden="true" className="mt-3 flex">
              {[
                "bg-background-selection",
                "bg-pink",
                "bg-green",
                "bg-yellow",
                "bg-blue",
                "bg-purple",
                "bg-orange",
                "bg-foreground",
              ].map((colour) => (
                <span key={colour} className={`h-4 w-6 ${colour}`} />
              ))}
            </div>
            <div className="terminal-line mt-3">
              <span className="terminal-prompt">$</span>
              <span className="terminal-cursor" />
            </div>
          </TerminalWindow>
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

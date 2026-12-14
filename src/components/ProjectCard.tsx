import { Code2, ExternalLink, GithubIcon } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/types";
import IDEWindow from "./IDEWindow";

type ProjectCardProps = {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
};

function ProjectPreview({ project }: Readonly<{ project: Project }>) {
  if (project.previewImage) {
    return (
      <div className="relative aspect-video overflow-hidden bg-background @2xl:aspect-auto @2xl:h-full @2xl:min-h-64">
        <Image
          src={project.previewImage.src}
          alt={project.previewImage.alt || project.title}
          fill
          sizes="(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-b from-transparent to-background-lighter/60" />
      </div>
    );
  }

  return (
    <div className="relative aspect-video overflow-hidden bg-background @2xl:aspect-auto @2xl:h-full @2xl:min-h-64">
      <div className="bg-gridlines absolute inset-0 opacity-60" />
      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-center gap-2 text-blue">
          <Code2 className="size-5" aria-hidden="true" />
          <span className="text-xs uppercase">case-study.ts</span>
        </div>
        <div>
          <p className="mb-1 text-xs text-text-muted">preview.status</p>
          <p className="text-2xl font-bold text-accent">{project.title}</p>
        </div>
      </div>
    </div>
  );
}

/** Split so the last word and "() {" can never be separated by a line break. */
function splitTitle(title: string): [string, string] {
  const i = title.lastIndexOf(" ");
  return i === -1 ? ["", title] : [title.slice(0, i + 1), title.slice(i + 1)];
}

const action =
  "inline-flex min-h-11 items-center gap-1.5 rounded-md px-4 text-sm font-bold transition-colors duration-150 active:translate-y-px";

export default function ProjectCard({
  project,
  index,
  onOpen,
}: Readonly<ProjectCardProps>) {
  const [head, tail] = splitTitle(project.title);
  return (
    <article className="group relative h-full @container">
      <IDEWindow
        title={`project_${index + 1}.tsx`}
        accent="var(--color-purple)"
        className="h-full transition-[border-color,translate] duration-150 focus-within:border-purple/70 hover:-translate-y-0.5 hover:border-purple/70"
      >
        <div className="grid h-full grid-rows-[auto_1fr] @2xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] @2xl:grid-rows-1">
          <ProjectPreview project={project} />

          <div className="flex flex-col gap-3 p-5">
            <h3 className="flex flex-col gap-1 text-lg font-bold text-pretty text-accent">
              <span className="code-keyword text-sm font-normal">function</span>
              <button
                type="button"
                onClick={() => onOpen(project)}
                className="block w-full cursor-pointer text-left after:absolute after:inset-0 after:rounded-lg after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent focus-visible:after:outline-solid"
              >
                {head}
                <span className="whitespace-nowrap">
                  {tail}
                  <span aria-hidden="true" className="code-bracket font-normal">
                    {"() {"}
                  </span>
                </span>
              </button>
            </h3>

            <p className="text-sm text-foreground/85">
              <span className="code-comment">{"// "}</span>
              {project.summary}
            </p>

            <ul className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-sm border border-border bg-background px-2 py-0.5 text-xs text-blue"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="text-foreground">
              <span className="code-bracket">{"}"}</span>
            </div>

            <div className="relative z-10 mt-auto flex flex-wrap gap-3 pt-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${action} border border-green/70 text-green hover:bg-green hover:text-background`}
                >
                  <GithubIcon className="size-4" aria-hidden="true" />
                  Code
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${action} border border-purple bg-purple text-background hover:bg-purple/85`}
                >
                  <ExternalLink className="size-4" aria-hidden="true" />
                  Demo
                </a>
              )}
            </div>
          </div>
        </div>
      </IDEWindow>
    </article>
  );
}

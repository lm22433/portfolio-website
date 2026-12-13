"use client";

import { useCallback, useRef, useState } from "react";
import { projects } from "@/data/projects";
import type { Project } from "@/types";
import { cn } from "@/utils/cn";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import SectionHeading from "./SectionHeading";

// 2 + 3 at ≥1024, featured + 2 + 2 at 768: no orphan rows.
const span = (index: number) =>
  cn(
    index === 0 && "md:col-span-2 lg:col-span-3",
    index === 1 && "lg:col-span-3",
    index > 1 && "lg:col-span-2",
  );

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const open = useCallback((project: Project, opener: HTMLButtonElement) => {
    openerRef.current = opener;
    setSelectedProject(project);
    setIsModalOpen(true);
  }, []);
  const close = useCallback(() => setIsModalOpen(false), []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="bg-crust py-(--space-3xl)"
    >
      <div className="container-x">
        <SectionHeading
          id="projects-title"
          index="02"
          title="Projects"
          comment={
            <>
              <span className="code-comment">{"// "}</span>
              <span className="text-foreground">
                Here are some of my recent projects that showcase my skills and
                passion for development
              </span>
            </>
          }
        />

        <ul className="grid gap-(--space-m) md:grid-cols-2 lg:grid-cols-6">
          {projects.map((project, index) => (
            <li key={project.title} className={span(index)}>
              <ProjectCard project={project} index={index} onOpen={open} />
            </li>
          ))}
        </ul>

        <ProjectModal
          isOpen={isModalOpen}
          onClose={close}
          project={selectedProject}
          returnFocusTo={openerRef}
        />
      </div>
    </section>
  );
}

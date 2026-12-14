"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import type { Project } from "@/types";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import SectionHeading from "./SectionHeading";

// 2 + 3 at ≥1024, featured + 2 + 2 at 768: no orphan rows.
const span = (index: number) => {
  if (index === 0) return "md:col-span-2 lg:col-span-3";
  if (index === 1) return "lg:col-span-3";
  return "lg:col-span-2";
};

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const open = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section
      id="projects"
      className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-background"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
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

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {projects.map((project, index) => (
            <li key={project.title} className={span(index)}>
              <ProjectCard project={project} index={index} onOpen={open} />
            </li>
          ))}
        </ul>

        <ProjectModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          project={selectedProject}
        />
      </div>
    </section>
  );
}

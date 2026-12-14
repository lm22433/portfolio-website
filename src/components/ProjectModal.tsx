"use client";

import { ExternalLink, GithubIcon, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Project } from "@/types";
import IDEWindow from "./IDEWindow";
import MediaCarousel, { MediaSlide, stage } from "./MediaCarousel";

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';

function FallbackMedia({ title }: Readonly<{ title: string }>) {
  return (
    <div className="relative flex min-h-56 flex-col justify-between gap-5 overflow-hidden rounded-md border border-border bg-background p-5">
      <div className="bg-gridlines absolute inset-0 opacity-50" />
      <div className="relative">
        <p className="mb-2 text-sm text-blue">preview.unavailable</p>
        <h3 className="text-3xl font-bold text-accent">{title}</h3>
      </div>
      <p className="relative max-w-xl text-sm text-foreground/75">
        This project does not have a live visual asset in the repository yet, so
        the case study focuses on the implementation notes and technical context
        below.
      </p>
    </div>
  );
}

const action =
  "inline-flex min-h-11 items-center gap-1.5 rounded-md px-5 text-sm font-bold transition-colors duration-150 active:translate-y-px";

export default function ProjectModal({
  isOpen,
  onClose,
  project,
}: Readonly<ProjectModalProps>) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // React state drives the native dialog (top layer, inert page, Esc).
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    }
    if (!isOpen && dialog.open) {
      dialog.close(); // native close returns focus to the opener
    }
  }, [isOpen]);

  // Keep Tab cycling inside the dialog instead of escaping to browser UI.
  const onKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key !== "Tab" || !ref.current) return;
    const items = [
      ...ref.current.querySelectorAll<HTMLElement>(FOCUSABLE),
    ].filter(
      (el) => !el.matches('[tabindex="-1"]') && el.getClientRects().length > 0,
    );
    const first = items[0];
    const last = items.at(-1);
    if (!first || !last) return;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  if (!project) return null;
  const media = project.media;

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-modal-title"
      className="project-dialog"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => isOpen && onClose()}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={onKeyDown}
    >
      <IDEWindow
        title={project.title}
        accent="var(--color-purple)"
        className="max-h-full min-h-0 flex-1"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border p-5">
          <div className="min-w-0">
            <p className="mb-1 text-xs tracking-wider text-text-muted uppercase">
              Project
            </p>
            <h2
              id="project-modal-title"
              className="text-2xl font-bold text-accent"
            >
              {project.title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md border border-border text-foreground/85 transition-colors duration-150 hover:bg-background-selection hover:text-foreground"
            aria-label="Close project details"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain p-5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent focus-visible:outline-solid">
          {media.length > 0 ? (
            <MediaCarousel
              key={`${project.title}-${isOpen}`}
              media={media}
              title={project.title}
            />
          ) : project.previewImage ? (
            <div className={stage}>
              <MediaSlide
                item={project.previewImage}
                altFallback={project.title}
              />
            </div>
          ) : (
            <FallbackMedia title={project.title} />
          )}

          <div>
            <h3 className="mb-2 text-lg font-bold text-foreground">
              Description
            </h3>
            <p className="max-w-[72ch] text-base text-foreground/85">
              {project.description}
            </p>
          </div>

          {project.tags.length > 0 && (
            <div>
              <h3 className="mb-2 text-lg font-bold text-foreground">
                Technologies
              </h3>
              <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-sm border border-border bg-background px-2.5 py-1 text-sm text-blue"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {(project.github || project.demo) && (
          <div className="flex flex-wrap gap-3 border-t border-border bg-background p-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`${action} border border-green/70 text-green hover:bg-green hover:text-background`}
              >
                <GithubIcon className="size-4" aria-hidden="true" />
                GitHub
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
        )}
      </IDEWindow>
    </dialog>
  );
}

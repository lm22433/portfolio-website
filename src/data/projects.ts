import type { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "Marine Conservation App",
    summary:
      "A cross-platform conservation tool for collecting field observations, syncing them to a Django backend, and supporting structured analysis for marine research workflows.",
    description:
      "Built as a full-stack mobile and web platform for marine conservation data collection. The project combined a Flutter client with a Django/PostgreSQL backend so field users could capture structured observations while administrators retained a clearer data pipeline for analysis and review. My work focused on turning a broad conservation brief into practical app workflows, backend models, and deployment-ready infrastructure.",
    media: [],
    tags: [
      "Flutter",
      "Dart",
      "Python",
      "Django",
      "PostgreSQL",
      "Docker",
      "AWS",
    ],
    github: "https://github.com/lm22433/2023-MarineConservationApp",
  },
  {
    title: "RedNoise",
    summary:
      "A CPU based ray tracer written in C++ supporting wireframe, rasterization and real-time ray tracing, featuring reflective and refractive materials, metallic surfaces, and environment mapping.",
    description:
      "RedNoise is a C++ graphics renderer exploring the pipeline from wireframe rendering through rasterization and CPU ray tracing. It implements reflective and refractive materials, metallic surfaces, and environment mapping, with a focus on understanding rendering algorithms rather than hiding them behind a high-level engine.",
    previewImage: {
      type: "image",
      src: "/projects/red-noise.png",
    },
    media: [
      {
        type: "image",
        src: "/projects/red-noise.png",
      },
      {
        type: "video",
        src: "/projects/red-noise/render.mp4",
      },
    ],
    tags: ["C++", "Computer Graphics"],
    github: "https://github.com/lm22433",
  },
  {
    title: "Shifting Sands",
    summary:
      "An augmented-reality Unity game built by a student team, using physical movement and mobile interaction to turn a local play space into a shared desert-themed puzzle experience.",
    description:
      "Shifting Sands was a team-built augmented-reality game developed in Unity. The project combined C# gameplay systems, AR interaction design, and public demo delivery, with media support for trailer, gameplay, and technical explanation. The strongest parts of the work were coordinating a playable team project, balancing technical constraints against game feel, and presenting a clear final experience.",
    previewImage: {
      type: "image",
      src: "/projects/shifting-sands/background_image.png",
    },
    media: [
      {
        type: "image",
        src: "/projects/shifting-sands/background_image.png",
      },
      {
        type: "image",
        src: "/projects/shifting-sands/group_photo.jpg",
      },
      {
        type: "video",
        src: "/projects/shifting-sands/trailer.mp4",
      },
      {
        type: "video",
        src: "/projects/shifting-sands/technical.mp4",
      },
      {
        type: "video",
        src: "/projects/shifting-sands/gameplay.mp4",
      },
    ],
    tags: ["Unity", "C#"],
    github: "https://github.com/lm22433/2024-SealTeam7",
    demo: "https://sealteam7-4976a.web.app",
  },
  {
    title: "High-Performance Computing",
    summary:
      "A systems-focused HPC codebase exploring parallel programming models, benchmark design, and performance trade-offs across CPU and GPU-oriented implementations.",
    description:
      "This project collects high-performance computing work around parallel algorithms, benchmark design, and performance-oriented implementation. It focuses on the practical engineering behind fast code: choosing suitable parallel models, reasoning about memory movement, comparing implementations, and keeping measurement methodology explicit enough to support technical conclusions.",
    media: [],
    tags: ["C++", "MPI", "OpenMP", "CUDA", "Parallel Computing"],
    github: "https://github.com/lm22433/high-performance-computing",
  },
  {
    title: "Portfolio Website",
    summary:
      "This portfolio: a Next.js and Tailwind interface using an IDE-inspired visual system to present projects, experience, contact details, and technical work.",
    description:
      "This site is designed as both a portfolio and a small front-end systems exercise. It uses Next.js, TypeScript, Tailwind CSS, local fonts, reusable IDE/terminal components, project modals, and responsive layouts to present work in a style that matches my developer identity without relying on a generic template.",
    previewImage: {
      type: "image",
      src: "/projects/portfolio-website/hero.png",
    },
    media: [
      {
        type: "image",
        src: "/projects/portfolio-website/hero.png",
      },
    ],
    tags: [
      "Node.js",
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Docker",
      "Biome",
    ],
    github: "https://github.com/lm22433/portfolio-website",
    demo: "https://harrygreentree.co.uk",
  },
];

"use client"

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { formatProjectCount } from "../hooks/useProject";

interface ProjectsHeaderProps {
  totalProjects: number;
}

const ProjectsHeader = ({ totalProjects }: ProjectsHeaderProps) => {
  return (
    <>
      {/* Back Navigation */}
      <Link
        href="/#project"
        data-project-header
        className="group mb-12 inline-flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-white"
      >
        <span className="grid size-10 place-items-center rounded-full border border-white/10 transition-colors group-hover:border-violet-400/50">
          <ArrowLeft className="size-4" />
        </span>
        Back to home
      </Link>

      {/* Page Header */}
      <header className="mb-14 flex flex-col gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-5">
          <p
            data-project-header
            className="font-heading text-xs tracking-[0.3em] text-violet-300 uppercase"
          >
            Portfolio / Selected Works
          </p>

          <h1
            data-project-header
            className="font-heading text-5xl leading-tight font-bold tracking-tight text-white md:text-7xl lg:text-8xl"
          >
            All{" "}
            <span className="bg-linear-to-r from-violet-300 to-sky-300 bg-clip-text text-transparent">
              Projects.
            </span>
          </h1>

          <p
            data-project-header
            className="font-body max-w-xl text-base leading-relaxed text-white/60 md:text-lg"
          >
            A collection of things I&apos;ve built, experimented with, and
            developed. From desktop applications to modern web platforms.
          </p>
        </div>

        {/* Project Counter */}
        <div data-project-header className="flex flex-col gap-1">
          <span className="font-heading text-4xl font-bold text-white">
            {formatProjectCount(totalProjects)}
          </span>

          <span className="text-xs tracking-widest text-white/40 uppercase">
            Total Projects
          </span>
        </div>
      </header>
    </>
  );
};

export default ProjectsHeader;

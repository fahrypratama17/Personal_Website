"use client";

import type { ReactNode } from "react";
import { useProjectsAnimation } from "../hooks/useProject";

interface ProjectsAnimationProviderProps {
  children: ReactNode;
}

const ProjectsAnimationProvider = ({
  children,
}: ProjectsAnimationProviderProps) => {
  const root = useProjectsAnimation();

  return (
    <main
      ref={root}
      className="bg-black-100 relative min-h-screen overflow-hidden px-6 pt-28 pb-20 md:px-[7.5vw] md:pt-36"
    >
      {children}
    </main>
  );
};

export default ProjectsAnimationProvider;

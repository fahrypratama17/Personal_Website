"use client";

import { useProjectsAnimation } from "../hooks/useProject";
import { ProjectsAnimationProviderProps } from "../types/type";

const ProjectsAnimationProvider = ({
  children,
}: ProjectsAnimationProviderProps) => {
  const root = useProjectsAnimation();

  return (
    <main
      ref={root}
      className="bg-black-100 relative min-h-screen overflow-hidden px-6 pt-18 pb-10 md:px-[7.5vw] md:pt-16"
    >
      {children}
    </main>
  );
};

export default ProjectsAnimationProvider;

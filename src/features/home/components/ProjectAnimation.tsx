"use client";

import type { ReactNode } from "react";
import { useProjectAnimation } from "@/features/home/animations/useProjectAnimation";

interface ProjectAnimationProps {
  children: ReactNode;
}

const ProjectAnimation = ({ children }: ProjectAnimationProps) => {
  const root = useProjectAnimation();

  return (
    <section ref={root} id="project" className="section relative isolate">
      {children}
    </section>
  );
};

export default ProjectAnimation;

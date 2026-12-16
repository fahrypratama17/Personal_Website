import type { ReactNode } from "react";
import type { projects } from "@/features/home/data/data";

export interface ProjectsHeaderProps {
  totalProjects: number;
}

export type ProjectItem = (typeof projects)[number];

export interface ProjectsGridProps {
  projects: readonly ProjectItem[];
}

export interface ProjectsAnimationProviderProps {
  children: ReactNode;
}

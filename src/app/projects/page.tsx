import type { Metadata } from "next";
import ProjectsView from '@/features/project/container/ProjectView';

export const metadata: Metadata = {
  title: "Projects | Portfolio",
  description:
    "Explore my collection of web applications, desktop applications, and software development projects.",
};

const ProjectsPage = () => {
  return <ProjectsView />;
};

export default ProjectsPage;
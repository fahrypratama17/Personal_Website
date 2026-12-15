import type { projects } from "@/features/home/data/data";
import ProjectCard from "@/shared/components/ProjectCard";

type ProjectItem = (typeof projects)[number];

interface ProjectsGridProps {
  projects: readonly ProjectItem[];
}

const ProjectsGrid = ({ projects }: ProjectsGridProps) => {
  return (
    <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </section>
  );
};

export default ProjectsGrid;

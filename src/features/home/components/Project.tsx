import { projects } from "@/features/home/data/data";
import ProjectAnimation from "./ProjectAnimation";
import ProjectHeader from "./ProjectHeader";
import ProjectCard from "./ProjectCard";
import ProjectCollection from "./ProjectCollection";
import ProjectProgress from "./ProjectProgress";
import { getFeaturedProjects } from "../hooks/useProject";

const Project = () => {
  const featuredProjects = getFeaturedProjects(projects);

  if (!featuredProjects.length) return null;

  return (
    <ProjectAnimation>
      <div
        data-proj="pin"
        className="flex flex-col justify-center gap-8 md:h-screen md:gap-10"
      >
        <ProjectHeader />

        <div
          data-proj="viewport"
          className="w-full md:snap-x md:snap-mandatory md:overflow-x-auto"
        >
          <div
            data-proj="track"
            className="relative mx-auto flex w-[90%] flex-col gap-10 md:mx-0 md:w-max md:flex-row md:gap-10 md:px-[7.5vw]"
          >
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}

            <ProjectCollection totalProjects={projects.length} />
          </div>
        </div>

        <ProjectProgress total={featuredProjects.length} />
      </div>
    </ProjectAnimation>
  );
};

export default Project;

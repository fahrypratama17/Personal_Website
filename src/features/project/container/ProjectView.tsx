import { projects } from "@/features/home/data/data";

import ProjectsAnimationProvider from "../components/ProjectsAnimationProvider";
import ProjectsBackground from "../components/ProjectsBackground";
import ProjectsHeader from "../components/ProjectsHeader";
import ProjectsGrid from "../components/ProjectsGrid";
import ProjectsFooter from "../components/ProjectsFooter";

const ProjectView = () => {
  return (
    <ProjectsAnimationProvider>
      <ProjectsBackground />

      <div className="relative mx-auto max-w-7xl">
        <ProjectsHeader totalProjects={projects.length} />

        <ProjectsGrid projects={projects} />

        <ProjectsFooter />
      </div>
    </ProjectsAnimationProvider>
  );
};

export default ProjectView;

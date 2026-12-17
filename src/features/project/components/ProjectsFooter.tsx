import { ArrowUpRight } from "lucide-react";

const ProjectsFooter = () => {
  return (
    <footer className="mt-20 flex flex-col items-center gap-5 border-t border-white/10 pt-12 text-center">
      <h2 className="font-heading text-2xl font-bold text-white">
        There&apos;s always more to explore.
      </h2>

      <p className="font-body max-w-md text-white/50">
        Find more experiments, open-source projects, and things I&apos;m
        currently working on.
      </p>

      <a
        href="https://github.com/fahrypratama17"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-violet-300 transition-colors hover:border-violet-400/50 hover:bg-violet-400/5"
      >
        Explore GitHub
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </footer>
  );
};

export default ProjectsFooter;

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ProjectCollectionProps {
  totalProjects: number;
}

const ProjectCollection = ({ totalProjects }: ProjectCollectionProps) => {
  return (
    <div
      data-proj="panel"
      className="md:w-[60vw] md:shrink-0 md:snap-center lg:w-[40vw]"
    >
      <div className="relative flex h-full min-h-64 flex-col items-center justify-center gap-6 overflow-hidden rounded-3xl border border-dashed border-white/15 p-8 text-center md:h-[min(60vh,540px)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(139,92,246,.18),transparent_60%)]" />

        <p className="font-heading relative text-xs tracking-[0.3em] text-violet-300 uppercase">
          The Collection
        </p>

        <h3 className="font-heading relative text-3xl font-bold text-white md:text-4xl">
          Want to see more?
        </h3>

        <p className="font-body relative max-w-xs text-white/60">
          Explore all of my projects, experiments, and development journey.
        </p>

        <Link
          href="/projects"
          className="group relative flex items-center gap-3 rounded-full border border-violet-300/40 bg-violet-400/5 px-6 py-3 font-semibold text-violet-300 transition-all duration-300 hover:border-violet-300 hover:bg-violet-400/10 hover:text-white"
        >
          View All Projects
          <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>

        <span className="relative text-xs tracking-widest text-white/40 uppercase">
          {totalProjects} Projects to Explore
        </span>
      </div>
    </div>
  );
};

export default ProjectCollection;

import { pad } from "../hooks/useProject";

interface ProjectProgressProps {
  total: number;
}

const ProjectProgress = ({ total }: ProjectProgressProps) => {
  return (
    <div
      aria-hidden="true"
      className="mx-auto hidden w-[85%] items-center gap-4 motion-reduce:hidden md:flex"
    >
      <div className="font-heading flex items-center gap-1 text-sm text-white/60 tabular-nums">
        <span className="inline-block overflow-hidden">
          <span data-proj="current" className="inline-block text-white">
            01
          </span>
        </span>

        <span>/ {pad(total)}</span>
      </div>

      <div className="h-px flex-1 bg-white/10">
        <div
          data-proj="progress"
          className="h-full origin-left bg-linear-to-r from-violet-400 to-sky-400"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <span className="font-heading text-xs tracking-[0.3em] text-white/40 uppercase">
        Scroll
      </span>
    </div>
  );
};

export default ProjectProgress;

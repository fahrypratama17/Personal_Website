import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/features/home/data/data";

type ProjectCardProps = {
  project: (typeof projects)[number];
  index: number;
};

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const { title, desc, img, iconLists, link } = project;

  const isRepo = link.includes("github.com");
  const number = String(index + 1).padStart(2, "0");

  const techName = (path: string) =>
    path.replace(/^\/|\.svg$/g, "").replace(/-/g, " ");

  return (
    <article
      data-project-card
      className="group bg-black-100 relative flex h-full flex-col
        overflow-hidden rounded-3xl border border-white/10
        transition-all duration-500 hover:-translate-y-1
        hover:border-violet-400/40"
    >
      {/* Project Image */}
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={img}
          alt={title}
          fill
          sizes="(min-width: 768px) 45vw, 90vw"
          className="object-cover brightness-75
            transition-all duration-700
            group-hover:scale-110 group-hover:brightness-100"
        />

        <div
          className="from-black-100 absolute inset-0
            bg-linear-to-t via-transparent to-transparent"
        />

        <span
          className="font-heading absolute top-5 right-5
            rounded-full border border-white/10 bg-black/40
            px-4 py-2 text-xs tracking-widest text-white/80
            backdrop-blur-md"
        >
          {number}
        </span>
      </div>

      {/* Project Content */}
      <div className="flex flex-1 flex-col gap-5 p-6 md:p-8">
        <div className="flex flex-col gap-3">
          <p
            className="font-heading text-xs tracking-[0.3em]
              text-violet-300 uppercase"
          >
            Project {number}
          </p>

          <h2
            className="font-heading text-2xl font-bold
              text-white md:text-3xl"
          >
            {title}
          </h2>

          <span
            className="h-px w-16 bg-linear-to-r
              from-violet-400 to-sky-400
              transition-all duration-500 group-hover:w-28"
          />

          <p className="font-body leading-relaxed text-white/60">
            {desc}
          </p>
        </div>

        {/* Technology & Project Link */}
        <div
          className="mt-auto flex flex-wrap items-center
            justify-between gap-4 border-t border-white/10 pt-5"
        >
          <div className="flex items-center">
            {iconLists.map((icon, i) => (
              <div
                key={icon}
                title={techName(icon)}
                style={{ zIndex: iconLists.length - i }}
                className="bg-black-100 -ml-2 flex size-10
                  items-center justify-center rounded-full
                  border border-white/20 first:ml-0
                  transition-transform duration-300 hover:-translate-y-1"
              >
                <Image
                  src={icon}
                  alt={techName(icon)}
                  width={24}
                  height={24}
                  className="size-6 object-contain"
                />
              </div>
            ))}
          </div>

          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link font-body flex items-center
              gap-2 text-sm font-semibold text-violet-300
              transition-colors hover:text-white"
          >
            {isRepo ? "View Source" : "Check Live Site"}

            <span
              className="grid size-9 place-items-center
                rounded-full border border-violet-300/40
                transition-transform duration-300
                group-hover/link:rotate-45"
            >
              <ArrowUpRight className="size-4" />
            </span>
          </a>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
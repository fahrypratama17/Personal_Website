import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import type { projects } from "@/features/home/data/data";
import { pad, techName, isGithubRepository } from "../hooks/useProject";

type ProjectItem = (typeof projects)[number];

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const { title, desc, img, iconLists, link } = project;

  const number = pad(index + 1);
  const isRepo = isGithubRepository(link);

  return (
    <div
      data-proj="panel"
      className="md:w-[78vw] md:shrink-0 md:snap-center lg:w-[64vw] xl:w-[58vw]"
    >
      <article
        data-proj="card"
        className="group bg-black-100 relative flex flex-col overflow-hidden rounded-3xl border border-white/10 transition-colors duration-300 hover:border-violet-400/30 md:grid md:h-[min(60vh,540px)] md:grid-cols-[1.35fr_1fr]"
      >
        {/* Project image */}
        <div
          data-proj="media"
          className="relative h-56 overflow-hidden sm:h-72 md:h-full"
        >
          <Image
            data-proj="img"
            fill
            src={img}
            alt={title}
            sizes="(min-width: 768px) 45vw, 90vw"
            className="object-cover brightness-75 transition-[filter,scale] duration-700 group-hover:brightness-100 md:scale-125 md:group-hover:scale-[1.35]"
          />

          <div className="from-black-100 absolute inset-0 bg-linear-to-t via-transparent to-transparent md:bg-linear-to-l" />
        </div>

        <div className="relative flex flex-col justify-between gap-6 overflow-hidden p-6 md:p-8">
          <span
            data-proj="num"
            aria-hidden="true"
            className="font-heading pointer-events-none absolute -top-4 right-2 text-8xl leading-none font-bold text-transparent [-webkit-text-stroke:1px_rgba(196,181,253,0.25)] md:text-9xl"
          >
            {number}
          </span>

          <div className="relative flex flex-col gap-4">
            <p
              data-proj="reveal"
              className="font-heading text-xs tracking-[0.3em] text-violet-300 uppercase"
            >
              Project {number}
            </p>

            <h3
              data-proj="reveal"
              className="font-heading text-2xl font-bold text-white md:text-3xl lg:text-4xl"
            >
              {title}
            </h3>

            <span
              data-proj="line"
              className="h-px w-16 origin-left bg-linear-to-r from-violet-400 to-sky-400"
            />

            <p
              data-proj="reveal"
              className="font-body text-base text-white/70 md:text-lg"
            >
              {desc}
            </p>
          </div>

          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center">
              {iconLists.map((icon, i) => (
                <div
                  key={icon}
                  data-proj="icon"
                  title={techName(icon)}
                  className="bg-black-100 -ml-2 flex size-10 items-center justify-center rounded-full border border-white/20 first:ml-0"
                  style={{
                    zIndex: iconLists.length - i,
                  }}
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
              data-proj="reveal"
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link font-body flex items-center gap-2 text-base font-bold text-violet-300 transition-colors duration-200 hover:text-white md:text-lg"
            >
              {isRepo ? "View Source" : "Check Live Site"}

              <span className="grid size-8 place-items-center rounded-full border border-violet-300/40 transition-transform duration-300 group-hover/link:rotate-45">
                <ArrowUpRight className="size-4" />
              </span>
            </a>
          </div>
        </div>
      </article>
    </div>
  );
};

export default ProjectCard;

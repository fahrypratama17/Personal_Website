"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { projects } from "@/features/home/data/data";
import ProjectCard from '@/shared/components/ProjectCard';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ProjectsView = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-project-header]", {
          y: 40,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.12,
          ease: "expo.out",
        });

        const cards = gsap.utils.toArray<HTMLElement>(
          "[data-project-card]",
        );

        cards.forEach((card) => {
          gsap.from(card, {
            y: 50,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 95%",
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <main
      ref={root}
      className="bg-black-100 relative min-h-screen overflow-hidden
        px-6 pt-28 pb-20 md:px-[7.5vw] md:pt-36"
    >
      {/* Background Decoration */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40
          size-[500px] rounded-full bg-violet-600/10 blur-[150px]"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 -left-60
          size-[500px] rounded-full bg-sky-600/10 blur-[150px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Back Navigation */}
        <Link
          href="/#project"
          data-project-header
          className="group mb-12 inline-flex items-center gap-3
            text-sm text-white/60 transition-colors hover:text-white"
        >
          <span
            className="grid size-10 place-items-center rounded-full
              border border-white/10 transition-colors
              group-hover:border-violet-400/50"
          >
            <ArrowLeft className="size-4" />
          </span>

          Back to home
        </Link>

        {/* Page Header */}
        <header
          className="mb-14 flex flex-col gap-6
            border-b border-white/10 pb-10
            md:flex-row md:items-end md:justify-between"
        >
          <div className="flex flex-col gap-5">
            <p
              data-project-header
              className="font-heading text-xs tracking-[0.3em]
                text-violet-300 uppercase"
            >
              Portfolio / Selected Works
            </p>

            <h1
              data-project-header
              className="font-heading text-5xl leading-tight
                font-bold tracking-tight text-white
                md:text-7xl lg:text-8xl"
            >
              All{" "}
              <span
                className="bg-linear-to-r from-violet-300
                  to-sky-300 bg-clip-text text-transparent"
              >
                Projects.
              </span>
            </h1>

            <p
              data-project-header
              className="font-body max-w-xl text-base
                leading-relaxed text-white/60 md:text-lg"
            >
              A collection of things I&apos;ve built,
              experimented with, and developed. From desktop
              applications to modern web platforms.
            </p>
          </div>

          {/* Project Counter */}
          <div data-project-header className="flex flex-col gap-1">
            <span className="font-heading text-4xl font-bold text-white">
              {String(projects.length).padStart(2, "0")}
            </span>

            <span className="text-xs tracking-widest text-white/40 uppercase">
              Total Projects
            </span>
          </div>
        </header>

        {/* Projects Grid */}
        <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </section>

        {/* Bottom CTA */}
        <footer
          className="mt-20 flex flex-col items-center gap-5
            border-t border-white/10 pt-12 text-center"
        >
          <h2 className="font-heading text-2xl font-bold text-white">
            There&apos;s always more to explore.
          </h2>

          <p className="font-body max-w-md text-white/50">
            Find more experiments, open-source projects,
            and things I&apos;m currently working on.
          </p>

          <a
            href="https://github.com/fahrypratama17"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-full
              border border-white/15 px-6 py-3 text-violet-300
              transition-colors hover:border-violet-400/50
              hover:bg-violet-400/5"
          >
            Explore GitHub

            <ArrowUpRight
              className="size-4 transition-transform
                group-hover:translate-x-0.5
                group-hover:-translate-y-0.5"
            />
          </a>
        </footer>
      </div>
    </main>
  );
};

export default ProjectsView;
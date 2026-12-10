"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MoveUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import MagicButton from "@/shared/components/MagicButton";
import { useHeroAnimation } from "../animations/useHeroAnimation";
import { ACCENT_FROM, HEADLINE } from "../constant/constant";
import { useHeroScroll } from "../hooks/useHeroScroll";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Hero = () => {
  const root = useHeroAnimation();
  const { scrollToProjects } = useHeroScroll();

  return (
    <section
      ref={root}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden"
    >
      <div data-hero="bg" className="pointer-events-none absolute inset-0">
        <div data-depth="-20" className="absolute inset-0">
          <div
            data-hero="grid"
            className={cn(
              "absolute inset-0 opacity-[0.07]",
              "bg-size-[100px_100px]",
              "bg-[linear-gradient(to_right,#e4e4e7_2px,transparent_2px),linear-gradient(to_bottom,#e4e4e7_2px,transparent_2px)]",
              "mask-[radial-gradient(ellipse_at_center,black_10%,transparent_70%)]",
            )}
          />
        </div>

        <div data-depth="60" className="absolute inset-0">
          <div
            data-hero="orb"
            className="absolute top-[30%] left-[35%] size-144 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,.22)_0%,transparent_65%)] will-change-transform md:size-192"
          />

          <div
            data-hero="orb"
            className="absolute top-[65%] left-[68%] size-120 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,.18)_0%,transparent_65%)] will-change-transform md:size-160"
          />
        </div>
      </div>

      <div
        data-hero="content"
        className="relative z-10 flex w-full flex-col items-center gap-4 px-4 md:gap-6"
      >
        <h1 className="font-heading w-full text-center text-4xl leading-tight font-bold tracking-wide text-white md:w-[70%] md:text-7xl">
          {HEADLINE.map((word, idx) => (
            <span
              key={word + idx}
              className="inline-block overflow-hidden pb-2 align-bottom"
            >
              <span
                data-hero="word"
                className="inline-block will-change-transform"
              >
                {idx >= ACCENT_FROM ? (
                  <span
                    data-hero="accent"
                    className="bg-linear-to-r from-violet-300 via-sky-300 to-violet-300 bg-size-[200%_auto] bg-clip-text text-transparent"
                  >
                    {word}
                  </span>
                ) : (
                  word
                )}
              </span>

              {idx < HEADLINE.length - 1 && "\u00A0"}
            </span>
          ))}
        </h1>

        <p
          data-hero="subtitle"
          className="font-body mb-4 w-[90%] text-center text-lg text-white/80 md:w-full md:text-2xl"
        >
          Hi, I&apos;m{" "}
          <span className="relative inline-block font-semibold text-white">
            Fahry
            <span
              data-hero="underline"
              className="absolute -bottom-1 left-0 h-0.5 w-full origin-left rounded-full bg-linear-to-r from-violet-400 to-sky-400"
            />
          </span>
          , a Full Stack Developer based in Indonesia
        </p>

        <div data-hero="cta">
          <div data-hero="magnet-area" className="p-4">
            <div data-hero="magnet">
              <MagicButton
                title="Explore My Work"
                position="right"
                icon={<MoveUpRight className="h-4 w-4" />}
                className="gap-2"
                handleClick={scrollToProjects}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

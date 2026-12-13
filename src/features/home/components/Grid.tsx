"use client";

import { Fragment } from "react";
import Image from "next/image";
import { Check, Copy, MapPin } from "lucide-react";
import { cn } from "@/lib/cn";
import { EMAIL } from "@/features/home/data/data";
import MagicButton from "@/shared/components/MagicButton";
import { GridGlobe } from "@/shared/components/GridGlobe";
import {
  ACCENT_FROM,
  BURST_COUNT,
  CODE,
  HEADING,
  TECH_COUNT,
  TECH_ROWS,
} from "../constant/constant";
import LocalTime from "./LocalTime";
import TechPill from "./TechPill";
import Tile from "./Tile";
import Chip from "./Chip";
import PulseDot from "./PulseDot";
import { useGridAnimation } from "../animations/useGridAnimation";
import { useCopyEmail } from "../hooks/useCopyEmail";

export default function Grid() {
  const { root, showGlobe, playCopyAnimation } = useGridAnimation();
  const { copied, copyEmail } = useCopyEmail(playCopyAnimation);

  return (
    <section ref={root} id="about" className="section relative isolate">
      <header
        data-grid="header"
        className="mx-auto mb-10 flex w-[90%] flex-col items-center gap-4 text-center md:mb-14 md:w-[70%]"
      >
        <h2 className="font-heading text-3xl leading-tight font-bold tracking-wide text-white md:text-5xl">
          {HEADING.map((word, idx) => (
            <Fragment key={word + idx}>
              <span className="inline-block overflow-hidden pb-2 align-bottom">
                <span data-grid="word" className="inline-block">
                  {idx >= ACCENT_FROM ? (
                    <span
                      data-grid="accent"
                      className="bg-linear-to-r from-violet-300 via-sky-300 to-violet-300 bg-size-[200%_auto] bg-clip-text text-transparent"
                    >
                      {word}
                    </span>
                  ) : (
                    word
                  )}
                </span>
              </span>
              {idx < HEADING.length - 1 && " "}
            </Fragment>
          ))}
        </h2>
        <p
          data-grid="lead"
          className="font-body max-w-2xl text-base text-white/60 md:text-lg"
        >
          From the first sketch to production, I care about how things work and
          how they feel.
        </p>
      </header>

      <div className="font-body mx-auto grid w-[90%] grid-cols-1 gap-4 md:w-[85%] md:auto-rows-[16rem] md:grid-cols-5">
        <Tile className="min-h-80 md:col-span-3 md:row-span-2">
          <Image
            data-parallax
            fill
            src="/pangantara.svg"
            alt="Pangantara"
            sizes="(min-width: 768px) 50vw, 90vw"
            className="scale-115 object-cover brightness-50 transition-[filter] duration-500 group-hover:brightness-90"
          />
          <div className="from-black-100 via-black-100/40 absolute inset-0 bg-linear-to-t to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-3 p-5 transition-transform duration-500 group-hover:-translate-y-1 md:p-8">
            <Chip>Featured Project</Chip>
            <p className="font-heading text-2xl font-bold text-white md:text-4xl">
              Transforming ideas into impactful solutions.
            </p>
            <p className="max-w-lg text-sm text-white/60 md:text-base">
              Pangantara streamlines ingredient procurement between SPPG and
              suppliers.
            </p>
          </div>
        </Tile>

        <Tile data-grid="globe" className="h-80 md:col-span-2 md:h-auto">
          {showGlobe ? (
            <GridGlobe />
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(59,130,246,.2),transparent_60%)]" />
          )}
          <div className="absolute bottom-4 left-4 z-50">
            <Chip>
              <MapPin className="size-3" />
              Indonesia · <LocalTime />
            </Chip>
          </div>
        </Tile>

        <Tile
          data-grid="tech"
          className="flex flex-col justify-between gap-5 py-5 md:col-span-2"
        >
          <div className="flex items-start justify-between gap-4 px-5">
            <div>
              <p className="text-xs tracking-[0.3em] text-white/50 uppercase">
                Always evolving
              </p>
              <p className="font-heading text-xl font-bold text-white md:text-2xl">
                and refining my craft.
              </p>
            </div>
            <div className="text-right">
              <p className="font-heading bg-linear-to-br from-violet-300 to-sky-300 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
                <span data-grid="count">{TECH_COUNT}</span>+
              </p>
              <p className="text-[10px] tracking-widest text-white/40 uppercase">
                tools
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            {TECH_ROWS.map((row, i) => (
              <div
                key={i}
                className="overflow-hidden mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
              >
                <div data-grid="marquee" className="flex w-max">
                  {[...row, ...row].map((tech, j) => (
                    <TechPill
                      key={tech.name + j}
                      tech={tech}
                      hidden={j >= row.length}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Tile>

        <Tile className="flex flex-col gap-3 p-5 md:col-span-2">
          <div>
            <p className="font-heading text-lg font-bold text-white md:text-xl">
              Developer at heart with a passion for technology.
            </p>
            <p className="text-sm text-white/50">
              Bridging the gap between clean code and intuitive design.
            </p>
          </div>
          <div
            data-grid="code"
            className="flex-1 overflow-hidden rounded-xl border border-white/10 bg-white/3"
          >
            <div className="flex gap-1.5 border-b border-white/10 px-3 py-2">
              <span className="size-2 rounded-full bg-red-400/70" />
              <span className="size-2 rounded-full bg-yellow-400/70" />
              <span className="size-2 rounded-full bg-green-400/70" />
            </div>
            <pre className="overflow-hidden px-3 py-2 font-mono text-[11px] leading-5 md:text-xs">
              {CODE.map((line, i) => (
                <div key={i} data-grid="code-line" className="w-max">
                  {line.map((token, j) => (
                    <span key={j} className={token.color}>
                      {token.text}
                    </span>
                  ))}
                  {i === CODE.length - 1 && (
                    <span
                      data-grid="cursor"
                      className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-violet-300"
                    />
                  )}
                </div>
              ))}
            </pre>
          </div>
        </Tile>

        <Tile className="min-h-80 md:col-span-3 md:row-span-2">
          <Image
            data-parallax
            fill
            src="/filkomevent.svg"
            alt="FilkomEvent"
            sizes="(min-width: 768px) 50vw, 90vw"
            className="scale-115 object-cover brightness-50 transition-[filter] duration-500 group-hover:brightness-90"
          />
          <div className="from-black-100 via-black-100/40 absolute inset-0 bg-linear-to-t to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-3 p-5 transition-transform duration-500 group-hover:-translate-y-1 md:p-8">
            <Chip>
              <PulseDot />
              Current Focus
            </Chip>
            <p className="font-heading text-2xl font-bold text-white md:text-4xl">
              Developing a modern platform for faculty events.
            </p>
            <p className="max-w-lg text-sm text-white/60 md:text-base">
              FilkomEvent handles event discovery, registration, and participant
              management, built with Laravel.
            </p>
          </div>
        </Tile>

        <Tile className="flex flex-col items-center justify-center gap-3 p-6 text-center md:col-span-2">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <div
              data-grid="blob"
              className="absolute -top-16 -left-10 size-64 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,.35),transparent_65%)]"
            />
            <div
              data-grid="blob"
              className="absolute -right-12 -bottom-20 size-72 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,.3),transparent_65%)]"
            />
            <div
              data-grid="blob"
              className="absolute top-1/3 left-1/3 size-40 rounded-full bg-[radial-gradient(circle,rgba(236,72,153,.18),transparent_65%)]"
            />
          </div>
          <div className="relative z-10 flex flex-col items-center gap-3">
            <p className="font-heading text-xl font-bold text-white md:text-2xl">
              Have a project in mind?
              <br />
              <span className="text-white/60">Let&apos;s make it happen.</span>
            </p>
            <div className="relative">
              <div className="pointer-events-none absolute top-1/2 left-1/2">
                {Array.from({ length: BURST_COUNT }, (_, i) => (
                  <span
                    key={i}
                    data-grid="burst"
                    className={cn(
                      "invisible absolute size-1.5 -translate-1/2 rounded-full",
                      i % 3 === 0
                        ? "bg-violet-300"
                        : i % 3 === 1
                          ? "bg-sky-300"
                          : "bg-pink-300",
                    )}
                  />
                ))}
              </div>
              <div data-grid="copy-btn">
                <MagicButton
                  title={copied ? "Email copied!" : "Copy my email address"}
                  icon={
                    copied ? (
                      <Check className="h-4 w-4 text-emerald-300" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )
                  }
                  position="left"
                  className="gap-2"
                  handleClick={copyEmail}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={copyEmail}
              className="font-mono text-xs break-all text-white/50 transition-colors hover:text-white"
            >
              {EMAIL}
            </button>
            <span className="sr-only">
              {copied ? "Email address copied to clipboard" : ""}
            </span>
          </div>
        </Tile>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { pad, getActiveProjectIndex } from "../hooks/useProject";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const useProjectAnimation = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      const select = (name: string) =>
        el.querySelector<HTMLElement>(`[data-proj="${name}"]`);

      const selectAll = (name: string) =>
        Array.from(el.querySelectorAll<HTMLElement>(`[data-proj="${name}"]`));

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 768px)",
        },
        (ctx) => {
          const { motion, desktop } = ctx.conditions as {
            motion: boolean;
            desktop: boolean;
          };

          if (!motion) return;

          const header = select("header");
          const cards = selectAll("card");
          const panels = selectAll("panel");

          // Header animation
          gsap
            .timeline({
              defaults: { ease: "expo.out" },
              scrollTrigger: {
                trigger: header,
                start: "top 85%",
              },
            })
            .from(selectAll("word"), {
              yPercent: 120,
              rotate: 8,
              autoAlpha: 0,
              duration: 1.2,
              stagger: 0.1,
            })
            .from(
              selectAll("lead"),
              {
                y: 20,
                autoAlpha: 0,
                duration: 1,
              },
              "-=0.9",
            );

          // Reusable content reveal
          const revealContent = (
            card: HTMLElement,
            trigger: ScrollTrigger.Vars,
          ) => {
            gsap
              .timeline({
                defaults: { ease: "expo.out" },
                scrollTrigger: {
                  trigger: card,
                  toggleActions: "play none none reverse",
                  ...trigger,
                },
              })
              .from(card.querySelectorAll("[data-proj=reveal]"), {
                y: 30,
                autoAlpha: 0,
                duration: 0.9,
                stagger: 0.08,
              })
              .from(
                card.querySelectorAll("[data-proj=icon]"),
                {
                  scale: 0,
                  rotate: -90,
                  duration: 0.6,
                  stagger: 0.06,
                  ease: "back.out(2)",
                },
                0.2,
              )
              .from(
                card.querySelectorAll("[data-proj=line]"),
                {
                  scaleX: 0,
                  duration: 0.8,
                  ease: "power3.inOut",
                },
                0.1,
              );
          };

          // Mobile animation
          if (!desktop) {
            cards.forEach((card) => {
              const media = card.querySelector("[data-proj=media]");
              const img = card.querySelector("[data-proj=img]");

              const timeline = gsap.timeline({
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "top 35%",
                  scrub: 0.5,
                },
              });

              timeline.fromTo(
                card,
                {
                  y: 60,
                  autoAlpha: 0.3,
                },
                {
                  y: 0,
                  autoAlpha: 1,
                  ease: "none",
                },
              );

              if (media) {
                timeline.fromTo(
                  media,
                  {
                    clipPath: "inset(12% 10% 12% 10% round 24px)",
                  },
                  {
                    clipPath: "inset(0% 0% 0% 0% round 0px)",
                    ease: "none",
                  },
                  0,
                );
              }

              if (img) {
                timeline.fromTo(
                  img,
                  { scale: 1.35 },
                  { scale: 1.1, ease: "none" },
                  0,
                );
              }

              revealContent(card, {
                start: "top 70%",
              });
            });

            return;
          }

          // Desktop horizontal animation
          const viewport = select("viewport");
          const track = select("track");
          const pin = select("pin");
          const counter = select("current");
          const progress = select("progress");

          if (!viewport || !track || !pin) return;

          const distance = () =>
            Math.max(0, track.scrollWidth - viewport.clientWidth);

          if (distance() <= 0) return;

          gsap.set(viewport, { overflow: "hidden" });

          // Progress bar
          const progressBar = progress
            ? gsap.quickSetter(progress, "scaleX")
            : undefined;

          if (progress) {
            gsap.set(progress, { scaleX: 0 });
          }

          // Cache layout measurements
          let scrollDistance = 0;
          let viewportWidth = 0;
          let projectCenters: number[] = [];

          const projectPanels = panels.filter((panel) =>
            panel.querySelector("[data-proj=card]"),
          );

          const measure = () => {
            scrollDistance = distance();
            viewportWidth = viewport.clientWidth;

            projectCenters = projectPanels.map(
              (panel) => panel.offsetLeft + panel.offsetWidth / 2,
            );
          };

          measure();

          // Animated counter
          let currentIdx = 0;

          const counterAnimation = counter
            ? gsap
                .timeline({ paused: true })
                .to(counter, {
                  yPercent: -100,
                  autoAlpha: 0,
                  duration: 0.15,
                })
                .call(() => {
                  counter.textContent = pad(currentIdx + 1);
                })
                .fromTo(
                  counter,
                  {
                    yPercent: 100,
                    autoAlpha: 0,
                  },
                  {
                    yPercent: 0,
                    autoAlpha: 1,
                    duration: 0.25,
                    immediateRender: false,
                  },
                )
            : undefined;

          const updateProgress = (value: number) => {
            progressBar?.(value);

            const viewportCenter = value * scrollDistance + viewportWidth / 2;

            const nextIdx = getActiveProjectIndex(
              projectCenters,
              viewportCenter,
            );

            if (nextIdx === currentIdx) return;

            currentIdx = nextIdx;
            counterAnimation?.restart();
          };

          // Horizontal scrolling
          const horizontal = gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            onUpdate: function (this: gsap.core.Tween) {
              updateProgress(this.progress());
            },
            scrollTrigger: {
              trigger: pin,
              pin: true,
              scrub: 1,
              start: "top top",
              end: () => `+=${Math.max(1, distance())}`,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onRefresh: measure,
            },
          });

          // Panel transition and parallax
          panels.forEach((panel) => {
            const img = panel.querySelector("[data-proj=img]");
            const num = panel.querySelector("[data-proj=num]");

            gsap.set(panel, {
              transformPerspective: 1400,
            });

            const timeline = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontal,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            });

            timeline
              .fromTo(
                panel,
                {
                  scale: 0.82,
                  rotationY: -14,
                  autoAlpha: 0.35,
                },
                {
                  scale: 1,
                  rotationY: 0,
                  autoAlpha: 1,
                  duration: 0.4,
                },
              )
              .to(panel, {
                scale: 1,
                duration: 0.2,
              })
              .to(panel, {
                scale: 0.88,
                rotationY: 12,
                autoAlpha: 0.35,
                duration: 0.4,
              });

            if (img) {
              timeline.fromTo(
                img,
                { xPercent: -8 },
                { xPercent: 8, duration: 1 },
                0,
              );
            }

            if (num) {
              timeline.fromTo(
                num,
                { xPercent: 60 },
                { xPercent: -60, duration: 1 },
                0,
              );
            }
          });

          cards.forEach((card) =>
            revealContent(card, {
              containerAnimation: horizontal,
              start: "left 75%",
            }),
          );

          return () => {
            if (counter) {
              counter.textContent = pad(1);
            }
          };
        },
        el,
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return root;
};

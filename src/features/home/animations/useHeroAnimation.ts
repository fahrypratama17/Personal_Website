"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const useHeroAnimation = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      gsap.set("[data-hero=orb]", {
        xPercent: -50,
        yPercent: -50,
      });

      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          finePointer: "(pointer: fine)",
        },
        (ctx) => {
          const { motion, finePointer } = ctx.conditions as {
            motion: boolean;
            finePointer: boolean;
          };

          if (!motion) return;

          let inView = false;
          let introCompleted = false;

          const ambient = gsap.timeline({
            repeat: -1,
            yoyo: true,
            paused: true,
          });

          ambient
            .to("[data-hero=orb]", {
              x: (i) => (i % 2 ? -80 : 80),
              y: (i) => (i % 2 ? 50 : -40),
              scale: (i) => (i % 2 ? 1.15 : 0.9),
              duration: 8,
              ease: "sine.inOut",
            })
            .to(
              "[data-hero=accent]",
              {
                backgroundPosition: "200% 50%",
                duration: 8,
                ease: "none",
              },
              0,
            );

          const intro = gsap.timeline({
            defaults: { ease: "expo.out" },
            onComplete: () => {
              introCompleted = true;

              if (inView) {
                ambient.play();
              }
            },
          });

          intro
            .from("[data-hero=grid]", {
              autoAlpha: 0,
              scale: 1.1,
              duration: 2,
            })
            .from(
              "[data-hero=orb]",
              {
                autoAlpha: 0,
                scale: 0.6,
                duration: 2,
                stagger: 0.2,
              },
              0,
            )
            .from(
              "[data-hero=word]",
              {
                yPercent: 120,
                rotate: 8,
                autoAlpha: 0,
                duration: 1.2,
                stagger: 0.07,
              },
              0.35,
            )
            .from(
              "[data-hero=subtitle]",
              {
                y: 24,
                autoAlpha: 0,
                duration: 1,
              },
              "-=0.8",
            )
            .from(
              "[data-hero=underline]",
              {
                scaleX: 0,
                duration: 0.9,
                ease: "power3.inOut",
              },
              "-=0.5",
            )
            .from(
              "[data-hero=cta]",
              {
                y: 20,
                scale: 0.9,
                autoAlpha: 0,
                duration: 1,
              },
              "-=0.7",
            );

          const visibilityTrigger = ScrollTrigger.create({
            trigger: el,
            start: "top bottom",
            end: "bottom top",

            onToggle: ({ isActive }) => {
              inView = isActive;

              if (!introCompleted) return;

              ambient.paused(!isActive);
            },
          });

          inView = visibilityTrigger.isActive;

          gsap.to("[data-hero=content]", {
            y: -120,
            scale: 0.95,
            autoAlpha: 0,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });

          gsap.to("[data-hero=bg]", {
            yPercent: 25,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });

          if (!finePointer) return;

          const layers = gsap.utils
            .toArray<HTMLElement>("[data-depth]", el)
            .map((layer) => ({
              depth: Number(layer.dataset.depth),
              x: gsap.quickTo(layer, "x", {
                duration: 1,
                ease: "power3",
              }),
              y: gsap.quickTo(layer, "y", {
                duration: 1,
                ease: "power3",
              }),
            }));

          const onMove = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;

            layers.forEach(({ depth, x, y }) => {
              x(nx * depth);
              y(ny * depth);
            });
          };

          const onLeave = () => {
            layers.forEach(({ x, y }) => {
              x(0);
              y(0);
            });
          };

          const magnetArea = el.querySelector<HTMLElement>(
            "[data-hero=magnet-area]",
          );

          const cta = el.querySelector<HTMLElement>("[data-hero=magnet]");

          const ctaX =
            cta &&
            gsap.quickTo(cta, "x", {
              duration: 0.5,
              ease: "power3",
            });

          const ctaY =
            cta &&
            gsap.quickTo(cta, "y", {
              duration: 0.5,
              ease: "power3",
            });

          const onCtaMove = (e: PointerEvent) => {
            if (!magnetArea || !ctaX || !ctaY) return;

            const rect = magnetArea.getBoundingClientRect();

            ctaX((e.clientX - rect.left - rect.width / 2) * 0.35);

            ctaY((e.clientY - rect.top - rect.height / 2) * 0.35);
          };

          const onCtaLeave = () => {
            ctaX?.(0);
            ctaY?.(0);
          };

          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerleave", onLeave);

          magnetArea?.addEventListener("pointermove", onCtaMove);

          magnetArea?.addEventListener("pointerleave", onCtaLeave);

          return () => {
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerleave", onLeave);

            magnetArea?.removeEventListener("pointermove", onCtaMove);

            magnetArea?.removeEventListener("pointerleave", onCtaLeave);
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

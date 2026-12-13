"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BURST_COUNT } from '../constant/constant';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const useGridAnimation = () => {
  const root = useRef<HTMLElement>(null);
  const [showGlobe, setShowGlobe] = useState(false);

  const { contextSafe } = useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      ScrollTrigger.create({
        trigger: "[data-grid=globe]",
        start: "top bottom+=300",
        once: true,
        onEnter: () => setShowGlobe(true),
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

          gsap.from("[data-grid=connector]", {
            scaleY: 0,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "top 45%",
              scrub: true,
            },
          });

          gsap
            .timeline({
              defaults: { ease: "expo.out" },
              scrollTrigger: {
                trigger: "[data-grid=header]",
                start: "top 80%",
              },
            })
            .from("[data-grid=badge]", { y: 24, autoAlpha: 0, duration: 1 })
            .from(
              "[data-grid=word]",
              {
                yPercent: 120,
                rotate: 8,
                autoAlpha: 0,
                duration: 1.2,
                stagger: 0.07,
              },
              0.15,
            )
            .from(
              "[data-grid=lead]",
              { y: 20, autoAlpha: 0, duration: 1 },
              "-=0.9",
            );

          gsap.set("[data-card]", { y: 80, scale: 0.96, autoAlpha: 0 });
          ScrollTrigger.batch("[data-card]", {
            start: "top 90%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                y: 0,
                scale: 1,
                autoAlpha: 1,
                duration: 1.1,
                stagger: 0.12,
                ease: "expo.out",
              }),
          });

          gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((img) => {
            gsap.fromTo(
              img,
              { yPercent: -6 },
              {
                yPercent: 6,
                ease: "none",
                scrollTrigger: {
                  trigger: img.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });

          gsap.to("[data-grid=bg]", {
            yPercent: -15,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });

          gsap
            .timeline({
              scrollTrigger: { trigger: "[data-grid=code]", start: "top 85%" },
            })
            .from("[data-grid=code-line]", {
              clipPath: "inset(0 100% 0 0)",
              duration: 0.6,
              ease: "steps(20)",
              stagger: 0.45,
            });

          gsap.from("[data-grid=count]", {
            textContent: 0,
            snap: { textContent: 1 },
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: "[data-grid=count]", start: "top 90%" },
          });

          const speed = { boost: 1, hover: 1 };
          const marquees = gsap.utils
            .toArray<HTMLElement>("[data-grid=marquee]")
            .map((track, i) =>
              gsap.fromTo(
                track,
                { xPercent: i % 2 ? -50 : 0 },
                {
                  xPercent: i % 2 ? 0 : -50,
                  duration: 30 + i * 6,
                  ease: "none",
                  repeat: -1,
                },
              ),
            );
          const applySpeed = () =>
            marquees.forEach((t) => t.timeScale(speed.boost * speed.hover));

          const techCard = el.querySelector<HTMLElement>("[data-grid=tech]");
          const onTechEnter = () =>
            gsap.to(speed, { hover: 0.2, duration: 0.6, onUpdate: applySpeed });
          const onTechLeave = () =>
            gsap.to(speed, { hover: 1, duration: 0.6, onUpdate: applySpeed });

          const ambient = gsap.timeline({ repeat: -1, yoyo: true });
          ambient
            .to("[data-grid=blob]", {
              x: (i) => [60, -70, 40][i % 3],
              y: (i) => [-30, 40, 30][i % 3],
              scale: (i) => [1.2, 0.85, 1.1][i % 3],
              duration: 6,
              ease: "sine.inOut",
            })
            .to(
              "[data-grid=accent]",
              { backgroundPosition: "200% 50%", duration: 6, ease: "none" },
              0,
            );

          const cursor = gsap.to("[data-grid=cursor]", {
            autoAlpha: 0,
            duration: 0.5,
            ease: "steps(1)",
            repeat: -1,
            yoyo: true,
          });

          const pulse = gsap.fromTo(
            "[data-grid=connector-dot]",
            { y: 0, autoAlpha: 1 },
            {
              y: () =>
                el.querySelector<HTMLElement>("[data-grid=connector]")
                  ?.offsetHeight ?? 0,
              autoAlpha: 0,
              duration: 1.8,
              ease: "power1.in",
              repeat: -1,
            },
          );

          const loops = [...marquees, ambient, cursor, pulse];

          ScrollTrigger.create({
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            onToggle: ({ isActive }) =>
              loops.forEach((t) => t.paused(!isActive)),
            onUpdate: (self) => {
              const boost = gsap.utils.clamp(
                1,
                5,
                1 + Math.abs(self.getVelocity()) / 600,
              );
              if (boost <= speed.boost) return;
              gsap.to(speed, {
                boost,
                duration: 0.2,
                overwrite: true,
                onUpdate: applySpeed,
                onComplete: () => {
                  gsap.to(speed, {
                    boost: 1,
                    duration: 1.2,
                    ease: "power2.out",
                    onUpdate: applySpeed,
                  });
                },
              });
            },
          });

          techCard?.addEventListener("pointerenter", onTechEnter);
          techCard?.addEventListener("pointerleave", onTechLeave);

          const cleanups = [
            () => {
              techCard?.removeEventListener("pointerenter", onTechEnter);
              techCard?.removeEventListener("pointerleave", onTechLeave);
            },
          ];

          if (finePointer) {
            gsap.utils.toArray<HTMLElement>("[data-card]").forEach((card) => {
              gsap.set(card, { transformPerspective: 1200 });
              const rx = gsap.quickTo(card, "rotationX", {
                duration: 0.6,
                ease: "power3",
              });
              const ry = gsap.quickTo(card, "rotationY", {
                duration: 0.6,
                ease: "power3",
              });

              const onMove = (e: PointerEvent) => {
                const r = card.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width;
                const py = (e.clientY - r.top) / r.height;
                card.style.setProperty("--mx", `${px * 100}%`);
                card.style.setProperty("--my", `${py * 100}%`);
                ry((px - 0.5) * 5);
                rx((0.5 - py) * 5);
              };
              const onLeave = () => {
                rx(0);
                ry(0);
              };

              card.addEventListener("pointermove", onMove);
              card.addEventListener("pointerleave", onLeave);
              cleanups.push(() => {
                card.removeEventListener("pointermove", onMove);
                card.removeEventListener("pointerleave", onLeave);
              });
            });
          }

          return () => cleanups.forEach((fn) => fn());
        },
        el,
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  const playCopyAnimation = contextSafe!(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      "[data-grid=burst]",
      { x: 0, y: 0, scale: 1, autoAlpha: 1 },
      {
        x: (i) =>
          Math.cos((i / BURST_COUNT) * Math.PI * 2) *
          gsap.utils.random(60, 110),
        y: (i) =>
          Math.sin((i / BURST_COUNT) * Math.PI * 2) * gsap.utils.random(40, 70),
        scale: 0,
        autoAlpha: 0,
        duration: 0.9,
        ease: "expo.out",
        overwrite: "auto",
      },
    );

    gsap.fromTo(
      "[data-grid=copy-btn]",
      { scale: 0.92 },
      {
        scale: 1,
        duration: 0.6,
        ease: "elastic.out(1, 0.4)",
        overwrite: "auto",
      },
    );
  });

  return { root, showGlobe, playCopyAnimation };
};

"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initProjectsAnimation } from "../animations/useProjectAnimation";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const useProjectsAnimation = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const element = root.current;

      if (!element) return;

      return initProjectsAnimation(element);
    },
    { scope: root },
  );

  return root;
};

export const formatProjectCount = (count: number): string =>
  String(count).padStart(2, "0");

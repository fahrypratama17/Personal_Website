import gsap from "gsap";

export const animateProjectsHeader = (root: HTMLElement) => {
  const elements = root.querySelectorAll<HTMLElement>("[data-project-header]");

  if (!elements.length) return;

  gsap.from(elements, {
    y: 40,
    autoAlpha: 0,
    duration: 1,
    stagger: 0.12,
    ease: "expo.out",
  });
};

export const animateProjectCards = (root: HTMLElement) => {
  const cards = root.querySelectorAll<HTMLElement>("[data-project-card]");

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
};

export const initProjectsAnimation = (root: HTMLElement) => {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    animateProjectsHeader(root);
    animateProjectCards(root);
  });

  return () => mm.revert();
};

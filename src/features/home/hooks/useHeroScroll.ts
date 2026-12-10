export const useHeroScroll = () => {
  const scrollToProjects = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    document.getElementById("project")?.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return { scrollToProjects };
};

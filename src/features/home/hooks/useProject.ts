export const FEATURED_PROJECT_LIMIT = 5;

export const getFeaturedProjects = <T>(projects: readonly T[]) =>
  projects.slice(0, FEATURED_PROJECT_LIMIT);

export const pad = (n: number): string => String(n).padStart(2, "0");

export const techName = (path: string): string =>
  path.replace(/^\/|\.svg$/g, "").replace(/-/g, " ");

export const isGithubRepository = (link: string): boolean => {
  try {
    return new URL(link).hostname === "github.com";
  } catch {
    return false;
  }
};

export const getActiveProjectIndex = (
  centers: readonly number[],
  viewportCenter: number,
): number => {
  let activeIndex = 0;
  let closestDistance = Infinity;

  centers.forEach((center, index) => {
    const distance = Math.abs(center - viewportCenter);

    if (distance < closestDistance) {
      closestDistance = distance;
      activeIndex = index;
    }
  });

  return activeIndex;
};

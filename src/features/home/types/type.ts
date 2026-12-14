import type { useCopyEmail } from "../hooks/useCopyEmail";

export type Tech = { name: string; icon?: string; mono?: string };

export interface ProjectTileProps {
  image: string;
  alt: string;
  label: string;
  title: string;
  description: string;
}

export interface GlobeTileProps {
  showGlobe: boolean;
}

export interface ContactTileProps {
  playCopyAnimation: Parameters<typeof useCopyEmail>[0];
}

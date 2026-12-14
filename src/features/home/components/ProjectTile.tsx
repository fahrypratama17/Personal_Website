import Image from "next/image";
import Tile from "./Tile";
import Chip from "./Chip";
import type { ProjectTileProps } from "../types/type";

const ProjectTile = ({
  image,
  alt,
  label,
  title,
  description,
}: ProjectTileProps) => {
  return (
    <Tile className="min-h-80 md:col-span-3 md:row-span-2">
      <Image
        data-parallax
        fill
        src={image}
        alt={alt}
        sizes="(min-width: 768px) 50vw, 90vw"
        className="scale-115 object-cover brightness-50 transition-[filter] duration-500 group-hover:brightness-90"
      />

      <div className="from-black-100 via-black-100/40 absolute inset-0 bg-linear-to-t to-transparent" />

      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-3 p-5 transition-transform duration-500 group-hover:-translate-y-1 md:p-8">
        <Chip>{label}</Chip>

        <p className="font-heading text-2xl font-bold text-white md:text-4xl">
          {title}
        </p>

        <p className="max-w-lg text-sm text-white/60 md:text-base">
          {description}
        </p>
      </div>
    </Tile>
  );
};

export default ProjectTile;

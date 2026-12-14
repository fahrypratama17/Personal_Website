import { MapPin } from "lucide-react";
import { GridGlobe } from "@/shared/components/GridGlobe";
import Tile from "./Tile";
import Chip from "./Chip";
import LocalTime from "./LocalTime";
import { GlobeTileProps } from "../types/type";

const GlobeTile = ({ showGlobe }: GlobeTileProps) => {
  return (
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
  );
};

export default GlobeTile;

import Tile from "./Tile";
import TechPill from "./TechPill";
import { TECH_ROWS, TECH_COUNT } from "../constant/constant";

const TechStackTile = () => {
  return (
    <Tile
      data-grid="tech"
      className="flex flex-col justify-between gap-5 py-5 md:col-span-2"
    >
      <div className="flex items-start justify-between gap-4 px-5">
        <div>
          <p className="text-xs tracking-[0.3em] text-white/50 uppercase">
            Always evolving
          </p>

          <p className="font-heading text-xl font-bold text-white md:text-2xl">
            and refining my craft.
          </p>
        </div>

        <div className="text-right">
          <p className="font-heading bg-linear-to-br from-violet-300 to-sky-300 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
            <span data-grid="count">{TECH_COUNT}</span>+
          </p>

          <p className="text-[10px] tracking-widest text-white/40 uppercase">
            tools
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {TECH_ROWS.map((row, i) => (
          <div
            key={i}
            className="overflow-hidden mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
          >
            <div data-grid="marquee" className="flex w-max">
              {[...row, ...row].map((tech, j) => (
                <TechPill
                  key={tech.name + j}
                  tech={tech}
                  hidden={j >= row.length}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Tile>
  );
};

export default TechStackTile;

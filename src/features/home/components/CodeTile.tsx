import Tile from "./Tile";
import { CODE } from "../constant/constant";

const CodeTile = () => {
  return (
    <Tile className="flex flex-col gap-3 p-5 md:col-span-2">
      <div>
        <p className="font-heading text-lg font-bold text-white md:text-xl">
          Developer at heart with a passion for technology.
        </p>

        <p className="text-sm text-white/50">
          Bridging the gap between clean code and intuitive design.
        </p>
      </div>

      <div
        data-grid="code"
        className="flex-1 overflow-hidden rounded-xl border border-white/10 bg-white/3"
      >
        <div className="flex gap-1.5 border-b border-white/10 px-3 py-2">
          <span className="size-2 rounded-full bg-red-400/70" />
          <span className="size-2 rounded-full bg-yellow-400/70" />
          <span className="size-2 rounded-full bg-green-400/70" />
        </div>

        <pre className="overflow-hidden px-3 py-2 font-mono text-[11px] leading-5 md:text-xs">
          {CODE.map((line, i) => (
            <span key={i} data-grid="code-line" className="block w-max">
              {line.map((token, j) => (
                <span key={j} className={token.color}>
                  {token.text}
                </span>
              ))}

              {i === CODE.length - 1 && (
                <span
                  data-grid="cursor"
                  className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-violet-300"
                />
              )}
            </span>
          ))}
        </pre>
      </div>
    </Tile>
  );
};

export default CodeTile;

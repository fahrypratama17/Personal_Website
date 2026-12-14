import { Fragment } from "react";
import { ACCENT_FROM, HEADING } from "../constant/constant";

const GridHeader = () => {
  return (
    <header
      data-grid="header"
      className="mx-auto mb-10 flex w-[90%] flex-col items-center gap-4 text-center md:mb-14 md:w-[70%]"
    >
      <h2 className="font-heading text-3xl leading-tight font-bold tracking-wide text-white md:text-5xl">
        {HEADING.map((word, idx) => (
          <Fragment key={word + idx}>
            <span className="inline-block overflow-hidden pb-2 align-bottom">
              <span data-grid="word" className="inline-block">
                {idx >= ACCENT_FROM ? (
                  <span
                    data-grid="accent"
                    className="bg-linear-to-r from-violet-300 via-sky-300 to-violet-300 bg-size-[200%_auto] bg-clip-text text-transparent"
                  >
                    {word}
                  </span>
                ) : (
                  word
                )}
              </span>
            </span>

            {idx < HEADING.length - 1 && " "}
          </Fragment>
        ))}
      </h2>

      <p
        data-grid="lead"
        className="font-body max-w-2xl text-base text-white/60 md:text-lg"
      >
        From the first sketch to production, I care about how things work and
        how they feel.
      </p>
    </header>
  );
};

export default GridHeader;

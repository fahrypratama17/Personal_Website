import { Fragment } from "react";

const HEADING = ["Featured", "Projects"];

const ProjectHeader = () => {
  return (
    <header
      data-proj="header"
      className="mx-auto flex w-[90%] flex-col items-center gap-4 text-center md:w-[85%] md:flex-row md:items-end md:justify-between md:text-left"
    >
      <div className="flex flex-col items-center gap-4 md:items-start">
        <h2 className="font-heading text-4xl leading-tight font-bold tracking-wide text-white md:text-6xl">
          {HEADING.map((word, idx) => (
            <Fragment key={word}>
              <span className="inline-block overflow-hidden pb-2 align-bottom">
                <span
                  data-proj="word"
                  className={
                    idx === 1
                      ? "inline-block bg-linear-to-r from-violet-300 to-sky-300 bg-clip-text text-transparent"
                      : "inline-block"
                  }
                >
                  {word}
                </span>
              </span>

              {idx < HEADING.length - 1 && " "}
            </Fragment>
          ))}
        </h2>
      </div>

      <p
        data-proj="lead"
        className="font-body max-w-sm text-base text-white/60 md:text-right md:text-lg"
      >
        A selection of things I&apos;ve built, from desktop apps to AI-powered
        platforms.
      </p>
    </header>
  );
};

export default ProjectHeader;

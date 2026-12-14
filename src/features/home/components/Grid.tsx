"use client";

import { useGridAnimation } from "../animations/useGridAnimation";
import GridHeader from "./GridHeader";
import ProjectTile from "./ProjectTile";
import GlobeTile from "./GlobeTile";
import TechStackTile from "./TechStackTile";
import CodeTile from "./CodeTile";
import ContactTile from "./ContactTile";

const Grid = () => {
  const { root, showGlobe, playCopyAnimation } = useGridAnimation();

  return (
    <section ref={root} id="about" className="section relative isolate">
      <GridHeader />

      <div className="font-body mx-auto grid w-[90%] grid-cols-1 gap-4 md:w-[85%] md:auto-rows-[16rem] md:grid-cols-5">
        <ProjectTile
          image="/pangantara.svg"
          alt="Pangantara"
          label="Featured Project"
          title="Transforming ideas into impactful solutions."
          description="Pangantara streamlines ingredient procurement between SPPG and suppliers."
        />

        <GlobeTile showGlobe={showGlobe} />

        <TechStackTile />

        <CodeTile />

        <ProjectTile
          image="/filkomevent.svg"
          alt="FilkomEvent"
          label="Current Focus"
          title="Developing a modern platform for faculty events."
          description="FilkomEvent handles event discovery, registration, and participant management, built with Laravel."
        />

        <ContactTile playCopyAnimation={playCopyAnimation} />
      </div>
    </section>
  );
};

export default Grid;

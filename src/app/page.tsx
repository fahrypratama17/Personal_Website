import { FloatingNav } from "@/shared/components/FloatingNavbar";
import { navItems } from "@/features/home/data/data";
import Hero from "@/features/home/section/Hero";
import Grid from "@/features/home/section/Grid";
import Project from "@/features/home/section/Project";
import Journey from "@/features/home/section/Journey";
import Reality from "@/features/home/section/Reality";
import Footer from "@/features/home/section/Footer";

const page = () => {
  return (
    <main className="bg-black-100 relative flex flex-col items-center justify-center overflow-hidden">
      <div className="w-full">
        <FloatingNav navItems={navItems} />
        <Hero />
        <Grid />
        <Project />
        <Journey />
        <Reality />
        <Footer />
      </div>
    </main>
  );
};

export default page;

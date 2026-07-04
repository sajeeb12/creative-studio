import { Metadata } from "next";
import ProjectCard from "../ui/portfolio/project-card";


export const metadata : Metadata = {
    title:'Portfolio || Creative Studio'
}

export default function PortfolioPage() {
  return (
    <div className="bg-[#F9F9F9] min-h-full px-16 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-base font-semibold uppercase tracking-[0.3em] text-[#3525CD]">
          OUR WORK
        </p>
        <h1 className="mb-6 text-7xl font-extrabold text-[#141B2B] max-w-3xl leading-20">
          Crafting digital experiences that matter.
        </h1>
        <p className="mb-16 max-w-3xl text-xl leading-8 text-[#464555]">
          A collection of precision-engineered solutions for world-class brands. 
          We blend strategic thinking with uncompromising aesthetics.
        </p>
        <div>
            <ProjectCard/>
        </div>
      </div>
      
    </div>
  );
}

import { useState } from "react";
import Projects from "../../data/featuredProject";


export default function FeaturedProjects() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="max-w-[1200px] bg-white mx-auto px-3 py-16 font-serif">

      <div className="text-center mb-10">
        <p className="text-xs font-sans font-medium tracking-widest uppercase text-[#C47742] mb-2">
          Student Work
        </p>
        <h2 className="text-4xl font-bold text-[#1A1A1A] tracking-tight">
          Featured Projects
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 ">
        {Projects.map((project) => (
          <div
            key={project.id}
            className="cursor-pointer border-2 rgba(0, 0, 0, 0.13) rounded-1xl"
            onMouseEnter={() => setHoveredId(project.id)}
            onMouseLeave={() => setHoveredId(null)}
          >

            <div className="w-full aspect-square overflow-hidden mb-3">
              <img
                src={project.image}
                alt={project.title}
                className={`w-full h-full object-cover transition-transform duration-500 ease-in-out ${hoveredId === project.id ? "scale-105" : "scale-100"
                  }`}
              />
            </div>


            <div className="pt-1 p-3">
              <p className="text-[11px] font-sans uppercase tracking-widest text-[#888] mb-1">
                {project.category} · {project.year}
              </p>
              <h3 className="text-[15px] font-semibold text-[#1A1A1A] font-serif mb-1">
                {project.title}
              </h3>
              <p className="text-[13px] font-sans text-[#555]">
                {project.artist}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
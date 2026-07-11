"use client";

import { useState } from "react";
import Image from "next/image";
import { studentProjects } from "@/data/research";

const filters = ["All", "Ongoing", "Completed"];

export default function StudentProjects() {
  const [active, setActive] = useState("All");

  const projects =
    active === "All"
      ? studentProjects
      : studentProjects.filter((item) => item.status === active);

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-8">
        {/* Heading */}

        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="text-[46px] font-semibold text-[#202020]">
            Student Projects
          </h2>

          <div className="flex rounded border border-[#DDD] overflow-hidden">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActive(filter)}
                className={`px-5 py-2 text-[14px] transition
                  ${
                    active === filter
                      ? "bg-[#C8A06B] text-white"
                      : "bg-white text-[#555] hover:bg-[#F6F6F6]"
                  }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Projects */}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={index}
              className="overflow-hidden rounded-md border border-[#E8E8E8] bg-white"
            >
              <div className="relative h-[270px] w-full">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-5">
                <p className="text-[12px] text-[#777]">{project.year}</p>

                <h3 className="mt-2 text-[24px] font-semibold leading-tight text-[#252525]">
                  {project.title}
                </h3>

                <p className="mt-2 text-[14px] text-[#666]">
                  {project.student}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import ProgramCard from "./ProgramCard";
import { programs } from "@/data/academics";

export default function Programs() {
  return (
    <section className="bg-white py-24">

      <div className="mx-auto max-w-7xl px-8">

        <h2 className="mb-14 text-[42px] font-bold text-[#222]">
          Programs & Degree Levels
        </h2>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">

          {programs.map((program, index) => (
            <ProgramCard
              key={index}
              {...program}
            />
          ))}

        </div>

      </div>

    </section>
  );
}
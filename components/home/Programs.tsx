import Link from "next/link";
import { programs } from "../../data/Programsdata";

export default function ProgramsSection() {
  return (
    <section className="bg-[#faf7f2] py-20 px-3">

      <div className="text-center mb-12">
        <p className="text-[#C8723A] text-sm font-medium tracking-widest uppercase mb-2">
          Departments
        </p>
        <h2 className="text-4xl font-bold text-[#1A1A1A] mb-3">
          Programs & Disciplines
        </h2>
        <p className="text-[#000000] text-sm max-w-md mx-auto">
          Explore our diverse range of programs designed to nurture artistic talent and creative thinking.
        </p>
      </div>


      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {programs.map((program) => (
          <div key={program.id} className="bg-white rounded overflow-hidden shadow-sm">

            <div className="w-full aspect-video overflow-hidden">
              <img
                src={program.image}
                alt={program.title}
                className="w-full h-full object-cover"
              />
            </div>


            <div className="p-4">
              <h3 className="text-base font-semibold text-[#1A1A1A] mb-1">
                {program.title}
              </h3>
              <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                {program.description}
              </p>
              <Link
                href={`/programs/${program.slug}`}
                className="block w-full text-center py-2 bg-[#C8723A] hover:bg-[#b5622e] text-white text-sm font-medium rounded-full transition-colors"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Link
          href="/academics"
          className="text-sm text-[#C47742] border border-[#C47742] px-6 py-2 hover:bg-[#C47742] hover:text-white hover:rounded-2xl transition-colors"
        >
          View All Programs
        </Link>
      </div>
    </section>
  );
}
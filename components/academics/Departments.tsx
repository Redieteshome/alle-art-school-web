import { departments } from "@/data/academics";
import DepartmentCard from "./DepartmentsCard";

export default function Departments() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-8">
        <h2 className="mb-14 text-[42px] font-bold text-[#202020]">
          Departments & Studios
        </h2>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {departments.map((department, index) => (
            <DepartmentCard key={index} {...department} />
          ))}
        </div>
      </div>
    </section>
  );
}

import Hero from "@/components/academics/Hero";
import Programs from "@/components/academics/Programs";
import Departments from "@/components/academics/Departments";
import Curriculum from "@/components/academics/Curriculum";

export default function AcademicsPage() {
  return (
    <main className="bg-white">
      <Hero />
      <Programs />
      <Departments />
      <Curriculum />
    </main>
  );
}

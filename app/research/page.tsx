import Hero from "@/components/research/Hero";
import ResearchAreas from "@/components/research/ResearchAreas";
import FacultyResearch from "@/components/research/FacultyResearch";
import StudentProjects from "@/components/research/StudentProjects";
import Publications from "@/components/research/Publications";

export default function ResearchPage() {
  return (
    <main className="bg-white">
      <Hero />
      <ResearchAreas />
      <FacultyResearch />
      <StudentProjects />
      <Publications />
    </main>
  );
}

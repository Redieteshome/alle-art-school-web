import Hero from "@/components/admission/Hero";
import Requirements from "@/components/admission/Requirements";
import Process from "@/components/admission/Process";
import ImportantDates from "@/components/admission/ImportantDates";
import Tuition from "@/components/admission/Tuition";
import FAQ from "@/components/admission/FAQ";

export default function AdmissionPage() {
  return (
    <main className="bg-white">
      <Hero />
      <Requirements />
      <Process /> 
      <ImportantDates />
      <Tuition />
      <FAQ />
    </main>
  );
}

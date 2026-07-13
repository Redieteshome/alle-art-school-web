import Image from "next/image";
import admissionHero from "@/public/acdamicsHero.png"
export default function Hero() {
  return (
    <section className="relative h-[380px] overflow-hidden">
      <Image
        src={admissionHero}
        alt="Admission"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/45" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-8 pb-14">
        <div className="text-white">
          <p className="mb-2 text-[15px] tracking-wide text-neutral-200">
            Admissions
          </p>

          <h1 className="text-5xl font-bold">Admission</h1>

          <p className="mt-4 max-w-xl text-[17px] leading-7 text-neutral-200">
            Begin your creative journey with Addis Ababa Arts School. Find
            admission requirements, application procedures, tuition information,
            and key deadlines.
          </p>
        </div>
      </div>
    </section>
  );
}

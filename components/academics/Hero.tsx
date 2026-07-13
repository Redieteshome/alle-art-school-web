import Image from "next/image";
import acadmicsHero from "@/public/acdamicsHero.png"

export default function Hero() {
  return (
    <section className="relative h-[380px] w-full overflow-hidden">
      {/* Background */}
      <Image
        src={acadmicsHero} 
        alt="Academics"
        fill
        priority
        className="object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-8 pb-14">
        <div className="text-white">
          <p className="mb-2 text-[15px] font-medium tracking-wide text-neutral-200">
            Education
          </p>

          <h1 className="mb-3 text-5xl font-bold leading-none">Academics</h1>

          <p className="max-w-xl text-[17px] leading-7 text-neutral-200">
            Rigorous programs that develop technical mastery, conceptual depth,
            and professional readiness across fine arts and design.
          </p>
        </div>
      </div>
    </section>
  );
}

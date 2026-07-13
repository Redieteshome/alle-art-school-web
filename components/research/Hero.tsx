import Image from "next/image";
import artGallery from "./image/art gallery.png"
export default function Hero() {
  return (
    <section className="relative h-[380px] overflow-hidden">
      <Image
        src={artGallery}
        alt="Research"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/45" />

      <div className="relative mx-auto flex h-full max-w-7xl items-end px-8 pb-14">
        <div className="max-w-2xl text-white">
          <h1 className="text-[54px] font-semibold leading-tight">
            Research & Creative Works
          </h1>

          <p className="mt-4 text-[18px] leading-8 text-white/90">
            Alle School is a center for practice-based research, where artistic
            making and academic inquiry converge to generate new forms of
            knowledge.
          </p>
        </div>
      </div>
    </section>
  );
}

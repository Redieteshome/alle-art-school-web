import Image from "next/image";
// import Hero from "@/public/GalleryHero.png"

const Hero = () => {
  return (
    <section className="relative h-[420px] w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src="/GalleryHero.png"
        alt="Gallery Hero"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
          <div className="max-w-xl">
            <h1 className="text-5xl font-bold text-white">Gallery</h1>

            <p className="mt-4 text-xl leading-relaxed text-white/95">
              Celebrating exceptional work from our students, faculty, and
              community exhibitions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

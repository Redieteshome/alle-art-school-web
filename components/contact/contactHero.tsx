import Image from "next/image";

export default function ContactHero() {
  return (
    <section className="relative h-[280px] w-full overflow-hidden md:h-[340px]">
      {/* Background image */}
      <Image
        src="/contact_hero.png"
        alt=""
        fill
        priority
        className="object-cover"
      />

      {/* Dark overlay so the text stays legible over any photo */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-6 md:px-12">
        <h1 className="text-4xl font-bold text-white md:text-5xl">Contact</h1>
        <p className="mt-3 text-base text-white/85 md:text-lg">
          Questions? We&apos;d love to hear from you. Reach out to our team.
        </p>
      </div>
    </section>
  );
}
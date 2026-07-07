import Image from "next/image";

type PageHeroProps = {
  title: string;
  subtitle: string;
  imageSrc: string;
};

export default function PageHero({ title, subtitle, imageSrc }: PageHeroProps) {
  return (
    <section className="relative h-[280px] w-full overflow-hidden md:h-[340px]">
      <Image src="/news_hero.png" alt="" fill priority className="object-cover" />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-6 md:px-12">
        <h1 className="text-4xl font-bold text-white md:text-5xl">{title}</h1>
        <p className="mt-3 text-base text-white/85 md:text-lg">{subtitle}</p>
      </div>
    </section>
  );
}
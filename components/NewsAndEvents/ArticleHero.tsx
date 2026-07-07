import Image from "next/image";

type ArticleHeroProps = {
  title: string;
  excerpt: string;
  heroImage: string;
};

export default function ArticleHero({ title, excerpt, heroImage }: ArticleHeroProps) {
  return (
    <div className="relative h-64 w-full md:h-90 pb-2">
      <Image src={heroImage} alt={title} fill priority className="object-cover" />

      <div className="absolute inset-0 bg-black/50" />

      <div className="absolute inset-0 flex flex-col justify-end px-9 pb-8 mb-4 md:px-12">
        <h1 className="text-2xl  text-white md:text-5xl">{title}</h1>

        <p className="mt-3 text-sm text-white/80 md:text-base">{excerpt}</p>
      </div>
    </div>
  );
}
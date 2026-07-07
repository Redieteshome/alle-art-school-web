import { notFound } from "next/navigation";
import ArticleHero from "../../../components/NewsAndEvents/ArticleHero";
import { newsList } from "../../../data/news";
import { eventList } from "../../../data/events";

export const dynamicParams = true;

type DetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  const newsSlugs = newsList.map((item) => ({ slug: item.slug }));
  const eventSlugs = eventList.map((item) => ({ slug: item.slug }));
  return [...newsSlugs, ...eventSlugs];
}

export async function generateMetadata({ params }: DetailPageProps) {
  const { slug } = await params;
  const article = newsList.find((item) => item.slug === slug);
  const event = eventList.find((item) => item.slug === slug);
  const item = article || event;

  if (!item) return {};

  return {
    title: `${item.title} | Alle School of Fine Arts and Design`,
    description: "excerpt" in item ? (item as any).excerpt : (item as any).description,
  };
}

export default async function DetailPage({ params }: DetailPageProps) {
  const { slug } = await params;
  const article = newsList.find((item) => item.slug === slug);
  const event = eventList.find((item) => item.slug === slug);
  const item = article || event;

  if (!item) {
    notFound();
  }

  if ("sections" in item) {
    const newsItem = item as any;
    return (
      <main className="bg-white">
        <ArticleHero
          title={newsItem.title}
          excerpt={newsItem.excerpt}
          heroImage={newsItem.heroImage}
        />

        {/* Layout matched to Figma */}
        <section className="mx-auto max-w-7xl px-6 md:px-12 pt-12 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">

            {/* LEFT: content */}
            <div className="md:col-span-7 space-y-10">
              {/* Render sections */}
              {newsItem.sections.map((section: any, idx: number) => (
                <div key={idx} className="space-y-3">
                  <h2 className="text-xl font-medium">
                    {section.heading}
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {section.paragraph}
                  </p>
                </div>
              ))}

              {/* Render detailInfo - the full page text */}
              {newsItem.detailInfo && (
                <div className="space-y-4">
                  {newsItem.detailInfo.split('\n\n').map((paragraph: string, idx: number) => (
                    <p key={idx} className="text-gray-700 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}
            </div>

            {/* RIGHT: sticky visual */}
            <div className="md:col-span-5 relative">
              <div className="md:sticky md:top-24 space-y-6">
                {newsItem.bodyImage && (
                  <img
                    src={newsItem.bodyImage}
                    alt=""
                    className="w-full rounded-lg object-cover"
                  />
                )}

                {/* optional secondary "decor text blocks" like Figma */}
                <p className="text-sm text-gray-500 leading-relaxed">
                  Supporting visual context or caption text goes here.
                </p>
              </div>
            </div>

          </div>
        </section>
      </main>
    );
  }

  const eventItem = item as any;
  return (
    <main>
      <ArticleHero
        title={eventItem.title}
        excerpt={eventItem.description}
        heroImage={eventItem.image}
      />
    </main>
  );
}
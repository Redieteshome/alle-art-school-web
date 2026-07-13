import PageHero from "../../components/NewsAndEvents/NewsHero";
import NewsSection from "../../components/NewsAndEvents/NewsSection";
import { newsList } from "../../data/news";
import { eventList } from "../../data/events";

export const metadata = {
  title: "News & Events | Alle School of Fine Arts and Design",
  description:
    "Stay updated on exhibitions, events, and announcements from Alle School.",
};

export default function NewsAndEventPage() {
  return (
    <main className="bg-white">
      <PageHero
        title="News & Events"
        subtitle="Stay updated on exhibitions, events, and announcements from Alle School."
        imageSrc="/news_hero.png"
      />

      <section className="mx-auto max-w-6xl space-y-20 px-6 py-14 md:px-12">
        <NewsSection title="Latest News" items={newsList} type="news" />
        <NewsSection title="Upcoming Events" items={eventList} type="event" />
      </section>
    </main>
  );
}
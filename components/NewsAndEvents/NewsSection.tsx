import NewsCard from "./NewsCard";
import EventCard from "./EventCard";
import { NewsItem } from "../../data/news";
import { EventItem } from "../../data/events";

type NewsSectionProps = {
  title: string;
  items: NewsItem[] | EventItem[];
  type: "news" | "event";
};

export default function NewsSection({ title, items, type }: NewsSectionProps) {
  return (
    <div>
      <h2 className="text-center text-2xl font-bold text-gray-900 md:text-3xl">{title}</h2>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {type === "news"
          ? (items as NewsItem[]).map((item) => (
            <NewsCard key={item.id} {...item} />
          ))
          : (items as EventItem[]).map((item) => (
            <EventCard key={item.id} {...item} />
          ))}
      </div>
    </div>
  );
}
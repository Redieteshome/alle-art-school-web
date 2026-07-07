import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import { EventItem } from "../../data/events";

export default function EventCard({ title, description, eventDate, location, slug, isFeatured }: EventItem) {
  if (isFeatured) {
    return (
      <Link
        href={`/newsAndEvent/${slug}`}
        className="flex flex-col rounded-lg bg-[#C47742] p-5 transition-opacity hover:opacity-95"
      >
        <span className="w-fit rounded bg-white/20 px-2 py-0.5 text-xs font-medium text-white">
          Event
        </span>
        <h3 className="mt-3 font-semibold text-white">{title}</h3>
        <p className="mt-2 flex-1 text-sm text-white/90">{description}</p>
        <div className="mt-4 space-y-1 text-xs text-white/90">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            <time>{eventDate}</time>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            <span>{location}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/newsAndEvents/${slug}`}
      className="flex flex-col rounded-lg border border-gray-200 bg-white p-5 transition-shadow hover:shadow-md"
    >
      <span className="w-fit rounded bg-[#F7F1EA] px-2 py-0.5 text-xs font-medium text-[#1F1E1D]">
        Event
      </span>
      <h3 className="mt-3 font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 flex-1 text-sm text-gray-600">{description}</p>
      <div className="mt-4 space-y-1 text-xs text-[#C47742]">
        <div className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5" />
          <time>{eventDate}</time>
        </div>
        <div className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5" />
          <span>{location}</span>
        </div>
      </div>
    </Link>
  );
}
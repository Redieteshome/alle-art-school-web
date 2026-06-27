import Link from "next/link";
import { newsList } from "../../data/newsData";
import { Calendar } from "lucide-react";

export default function NewsSection() {
  const featured = newsList.filter((item) => item.isFeatured);

  return (
    <section className="bg-[#faf7f2] py-20 px-6">

      <div className="text-center mb-12">
        <p className="text-[#C8723A] text-sm font-medium tracking-widest uppercase mb-2">
          Latest News
        </p>
        <h2 className="text-4xl font-bold text-[#1A1A1A]">News & Events</h2>
      </div>


      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {featured.map((item) => (
          <div key={item.id} className="bg-white rounded-lg p-6 flex flex-col gap-3 shadow-sm">

            <span className="self-start text-xs border border-gray-300 text-gray-600 px-3 py-1 rounded-full">
              {item.tag}
            </span>


            <h3 className="text-base font-semibold text-[#1A1A1A] leading-snug">
              {item.title}
            </h3>


            <p className="text-sm text-gray-500 leading-relaxed flex-1">
              {item.excerpt}
            </p>


            <div className="flex items-center gap-2 text-[#C8723A] text-xs">
              <Calendar className="w-4 h-4" />
              <span>{item.date}</span>
            </div>
          </div>
        ))}
      </div>


      <div className="text-center">
        <Link
          href="/news"
          className="text-bold text-[#C8723A] border border-[#C8723A] px-6 py-2 hover:bg-[#C8723A] hover:text-white hover:rounded-sm transition-colors"
        >
          View All News
        </Link>
      </div>
    </section>
  );
}
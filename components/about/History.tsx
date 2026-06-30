import React from "react";

interface HistoryEvent {
  year: string;
  title: string;
  description: string;
}

const HISTORY: HistoryEvent[] = [
  {
    year: "1958",
    title: "Foundation",
    description:
      "Established as part of Addis Ababa University with a mission to preserve Ethiopian artistic traditions while embracing modernist movements. The school opened with departments in painting and sculpture under the leadership of pioneering Ethiopian artists.",
  },
  {
    year: "1970",
    title: "Expansion Era",
    description:
      "New departments were added including visual communication and industrial design, reflecting Ethiopia's growing need for professional designers in the post-revolution era. The school became a hub for politically engaged art and social commentary.",
  },
  {
    year: "1970",
    title: "Expansion Era",
    description:
      "New departments were added including visual communication and industrial design, reflecting Ethiopia's growing need for professional designers in the post-revolution era. The school became a hub for politically engaged art and social commentary.",
  },
  {
    year: "1970",
    title: "Expansion Era",
    description:
      "New departments were added including visual communication and industrial design, reflecting Ethiopia's growing need for professional designers in the post-revolution era. The school became a hub for politically engaged art and social commentary.",
  },
];

function HistoryItem({ year, title, description }: HistoryEvent) {
  return (
    <div className="grid grid-cols-[100px_1fr] gap-6 border-t border-neutral-200 py-8 first:border-t-0 first:pt-0">
      <span className="text-2xl font-bold text-neutral-900">{year}</span>
      <div className="flex flex-col gap-2">
        <h3 className="text-base font-semibold text-[#C98A4B]">{title}</h3>
        <p className="text-sm leading-relaxed text-neutral-600">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function OurHistory() {
  return (
    <section className="bg-white px-8 py-20 md:px-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-12 text-4xl font-extrabold tracking-tight text-neutral-900 md:text-5xl">
          Our History
        </h2>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col">
            {HISTORY.map((event, i) => (
              <HistoryItem
                key={i}
                year={event.year}
                title={event.title}
                description={event.description}
              />
            ))}
          </div>

          <div className="lg:sticky lg:top-8 lg:h-fit">
            <img
              src="/old_building.jpg"
              alt="Alle School of Fine Arts and Design building"
              className="h-full w-full rounded-lg object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
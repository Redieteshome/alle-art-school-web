export type EventItem = {
  id: number;
  title: string;
  description: string;
  eventDate: string; // ISO format
  location: string;
  image: string;
  slug: string;
  isFeatured?: boolean;
};

export const eventList: EventItem[] = [
  {
    id: 1,
    title: "The Future of Ethiopian Design: A Student Perspective",
    description:
      "Senior students share their vision for how Ethiopian design can shape global creative industries.",
    eventDate: "2026-08-20",
    location: "Alle School Main Gallery",
    image: "/news_hero.png",
    slug: "annual-student-exhibition",
    isFeatured: true,
  },
  {
    id: 2,
    title: "The Future of Ethiopian Design: A Student Perspective",
    description:
      "Senior students share their vision for how Ethiopian design can shape global creative industries.",
    eventDate: "2026-09-05",
    location: "Lecture Hall A",
    image: "/news_hero.png",
    slug: "modern-african-design",
  },
  {
    id: 3,
    title: "The Future of Ethiopian Design: A Student Perspective",
    description:
      "Senior students share their vision for how Ethiopian design can shape global creative industries.",
    eventDate: "2026-10-01",
    location: "Design Studio",
    image: "/news_hero.png",
    slug: "portfolio-review-day",
  },
];
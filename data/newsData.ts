export type NewsItem = {
  id: number;
  tag: "Blog" | "News" | "Lecture";
  title: string;
  excerpt: string;
  date: string;
  isFeatured: boolean;
  slug: string;
};

export const newsList: NewsItem[] = [
  {
    id: 1,
    tag: "Blog",
    title: "The Future of Ethiopian Design: A Student Perspective",
    excerpt: "Senior students share their vision for how Ethiopian design can shape global creative industries while....",
    date: "Mar 10, 2026",
    isFeatured: true,
    slug: "future-of-ethiopian-design-1",
  },
  {
    id: 2,
    tag: "News",
    title: "The Future of Ethiopian Design: A Student Perspective",
    excerpt: "Senior students share their vision for how Ethiopian design can shape global creative industries while....",
    date: "Mar 10, 2026",
    isFeatured: true,
    slug: "future-of-ethiopian-design-2",
  },
  {
    id: 3,
    tag: "Lecture",
    title: "The Future of Ethiopian Design: A Student Perspective",
    excerpt: "Senior students share their vision for how Ethiopian design can shape global creative industries while....",
    date: "Mar 10, 2026",
    isFeatured: true,
    slug: "future-of-ethiopian-design-3",
  },
  {
    id: 4,
    tag: "Blog",
    title: "The Future of Ethiopian Design: A Student Perspective",
    excerpt: "Senior students share their vision for how Ethiopian design can shape global creative industries while....",
    date: "Mar 10, 2026",
    isFeatured: true,
    slug: "future-of-ethiopian-design-4",
  },
  {
    id: 5,
    tag: "News",
    title: "The Future of Ethiopian Design: A Student Perspective",
    excerpt: "Senior students share their vision for how Ethiopian design can shape global creative industries while....",
    date: "Mar 10, 2026",
    isFeatured: true,
    slug: "future-of-ethiopian-design-5",
  },
  {
    id: 6,
    tag: "Lecture",
    title: "The Future of Ethiopian Design: A Student Perspective",
    excerpt: "Senior students share their vision for how Ethiopian design can shape global creative industries while....",
    date: "Mar 10, 2026",
    isFeatured: false,
    slug: "future-of-ethiopian-design-6",
  },
];
export type Program = {
  id: number;
  image: string;
  title: string;
  description: string;
  slug: string;
};

export const programs: Program[] = [
  {
    id: 1,
    image: "program_image.png",
    title: "Fine Arts",
    description: "Painting, sculpture, printmaking, installation, and mixed media.",
    slug: "fine-arts",
  },
  {
    id: 2,
    image: "/program_image.png",
    title: "Sculpture & Spatial Arts",
    description: "Painting, sculpture, printmaking, installation, and mixed media.",
    slug: "sculpture-spatial-arts",
  },
  {
    id: 3,
    image: "/program_image.png",
    title: "Printmaking & Graphic Arts",
    description: "Painting, sculpture, printmaking, installation, and mixed media.",
    slug: "printmaking-graphic-arts",
  },
];
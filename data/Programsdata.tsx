import artwork from "@/public/artwork.png";

export type Program = {
  id: number;
  image: any; // or StaticImageData
  title: string;
  description: string;
  slug: string;
};

export const programs: Program[] = [
  {
    id: 1,
    image: artwork,
    title: "Fine Arts",
    description:
      "Painting, sculpture, printmaking, installation, and mixed media.",
    slug: "fine-arts",
  },
  {
    id: 2,
    image: artwork,
    title: "Sculpture & Spatial Arts",
    description:
      "Painting, sculpture, printmaking, installation, and mixed media.",
    slug: "sculpture-spatial-arts",
  },
  {
    id: 3,
    image: artwork,
    title: "Printmaking & Graphic Arts",
    description:
      "Painting, sculpture, printmaking, installation, and mixed media.",
    slug: "printmaking-graphic-arts",
  },
];

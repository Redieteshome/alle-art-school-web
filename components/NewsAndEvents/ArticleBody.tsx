import Image from "next/image";
import { ArticleSection } from "../../data/news";

type ArticleBodyProps = {
  sections: ArticleSection[];
  bodyImage?: string;
};

/**
 * Renders the article as a balanced two-column layout using CSS multi-column,
 * so it reflows correctly regardless of how much text or how many sections
 * a given article has — no manual left/right splitting required.
 */
export default function ArticleBody({ sections, bodyImage }: ArticleBodyProps) {
  return (
    <div className="columns-1 gap-10 md:columns-2">
      {sections.map((section, index) => (
        <div key={index} className="mb-8 break-inside-avoid">
          <h2 className="font-semibold text-gray-900">{section.heading}</h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">{section.paragraph}</p>
        </div>
      ))}

      {bodyImage && (
        <div className="relative mb-8 h-64 w-full break-inside-avoid overflow-hidden rounded-lg">
          <Image src={bodyImage} alt="" fill className="object-cover" />
        </div>
      )}
    </div>
  );
}
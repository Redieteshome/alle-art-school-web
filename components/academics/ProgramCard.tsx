import Image, { StaticImageData } from "next/image";

interface ProgramCardProps {
  title: string;
  image: string | StaticImageData;
  description: string;
  tags: string[];
}



export default function ProgramCard({
  title,
  description,
  image,
  tags,
}: ProgramCardProps) {
  return (
    <div className="overflow-hidden rounded-md border border-[#E5E5E5] bg-white transition duration-300 hover:shadow-lg">
      {/* Image */}
      <div className="relative h-[250px] w-full">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-[22px] font-semibold text-[#202020]">{title}</h3>

        <p className="mt-3 text-[14px] leading-6 text-[#666666]">
          {description}
        </p>

        {/* Tags */}

        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-sm border border-[#E7E7E7] bg-[#FAFAFA] px-3 py-1 text-[12px] text-[#555]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Button */}

        <button
          className="
          mt-6
          rounded
          bg-[#C8A06B]
          px-5
          py-3
          text-sm
          font-medium
          text-white
          transition
          hover:bg-[#b88d55]
          "
        >
          Apply to this Program
        </button>
      </div>
    </div>
  );
}

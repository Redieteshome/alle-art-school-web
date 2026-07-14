import Image, { StaticImageData } from "next/image";
import { FaUserTie } from "react-icons/fa";
import { IoColorPaletteOutline } from "react-icons/io5";

interface DepartmentCardProps {
  title: string;
  image: string | StaticImageData;
  faculty: number;
  students: number;
  description: string;
}

export default function DepartmentCard({
  title,
  image,
  faculty,
  students,
  description,
}: DepartmentCardProps) {
  return (
    <div className="overflow-hidden rounded-md border border-[#E7E7E7] bg-white transition duration-300 hover:shadow-lg">
      {/* Image */}

      <div className="relative h-[235px] w-full">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>

      <div className="p-5">
        <h3 className="text-[22px] font-semibold text-[#202020]">{title}</h3>

        <div className="mt-4 flex items-center gap-6 text-sm text-[#666]">
          <div className="flex items-center gap-2">
            <FaUserTie className="text-[#C8A06B] text-[15px]" />
            <span>{faculty} Faculty</span>
          </div>

          <div className="flex items-center gap-2">
            <IoColorPaletteOutline className="text-[#C8A06B] text-[16px]" />
            <span>{students} Students</span>
          </div>
        </div>

        <p className="mt-4 text-[14px] leading-6 text-[#666]">{description}</p>
      </div>
    </div>
  );
}

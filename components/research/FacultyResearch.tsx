import Image from "next/image";
import { facultyResearch } from "@/data/research";

export default function FacultyResearch() {
  return (
    <section className="bg-[#EDF8FB] py-24">
      <div className="mx-auto max-w-7xl px-8">
        <h2 className="mb-14 text-[46px] font-semibold text-[#202020]">
          Faculty Research
        </h2>

        <div className="grid gap-8 lg:grid-cols-2">
          {facultyResearch.map((item, index) => (
            <article
              key={index}
              className="
    flex
    gap-5
    rounded-md
    border
    border-[#E6E6E6]
    bg-white
    p-4
  "
            >
              {/* Image */}

              <div
                className="
      relative
      h-[110px]
      w-[95px]
      flex-shrink-0
      overflow-hidden
      rounded-md
      self-start
    "
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}

              <div className="flex flex-1 flex-col">
                <div className="mb-2 flex items-center gap-2">
                  <span className="rounded bg-[#DFF7E4] px-2 py-[2px] text-[10px] font-medium text-[#37A85A]">
                    {item.status}
                  </span>

                  <span className="text-[11px] text-[#555]">
                    {item.category}
                  </span>
                </div>

                <h3 className="text-[15px] font-medium leading-5 text-[#222]">
                  {item.title}
                </h3>

                <p className="mt-1 text-[13px] text-[#C59662]">{item.author}</p>

                <p className="mt-3 text-[13px] leading-5 text-[#555]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
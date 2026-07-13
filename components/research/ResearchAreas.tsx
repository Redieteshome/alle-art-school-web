import { researchAreas } from "@/data/research";

export default function ResearchAreas() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-8">
        {/* Heading */}

        <h2 className="mb-14 text-[46px] font-semibold text-[#202020]">
          Research Areas
        </h2>

        {/* Cards */}

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {researchAreas.map((item, index) => (
            <article
              key={index}
              className="
                rounded-md
                border
                border-[#E6DDD3]
                bg-[#F8F3ED]
                p-6
                transition
                hover:shadow-sm
              "
            >
              <h3 className="mb-4 text-[24px] font-semibold leading-tight text-[#262626]">
                {item.title}
              </h3>

              <p className="mb-6 text-[15px] leading-7 text-[#555555]">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="
                      rounded-sm
                      bg-[#EFE4D6]
                      px-3
                      py-1
                      text-[12px]
                      text-[#6B6258]
                    "
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

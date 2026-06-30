import { tuition } from "@/data/admission";

export default function Tuition() {
  return (
    <section className="bg-[#F8F3ED] py-24">
      <div className="mx-auto max-w-7xl px-8">
        <h2 className="mb-14 text-[48px] font-semibold text-[#1f1f1f]">
          Tuition & Fees
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {tuition.map((item, index) => (
            <div
              key={index}
              className="rounded-[4px] border border-[#D9D9D9] bg-white p-6"
            >
              <p className="mb-6 text-[15px] text-[#C8A06B]">{item.program}</p>

              <div className="mb-5 flex items-end gap-2">
                <h3 className="text-[52px] font-bold leading-none text-[#222]">
                  {item.fee}
                </h3>

                <span className="mb-2 text-[12px] text-[#B5B5B5]">
                  {item.unit}
                </span>
              </div>

              <p className="text-[14px] leading-6 text-[#555]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-[#ECE7E2] px-6 py-5 text-[14px] leading-7 text-[#555]">
          <strong>Scholarships available:</strong> Merit-based scholarships of
          25%, 50%, 75%, and full tuition are available. Financial aid and
          work-study opportunities are also offered. Apply for financial aid
          with your admission application.
        </div>
      </div>
    </section>
  );
}

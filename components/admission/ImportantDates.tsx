import { importantDates } from "@/data/admission";

export default function ImportantDates() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-8">
        <h2 className="mb-16 text-[48px] font-semibold text-[#202020]">
          Important Dates
        </h2>

        <div className="space-y-10">
          {importantDates.map((item) => (
            <div key={item.event} className="grid grid-cols-12 items-center">
              <div className="col-span-5">
                <p className="text-[18px] font-medium text-[#202020]">
                  {item.event}
                </p>
              </div>

              <div className="col-span-3">
                <p className="text-[18px] font-semibold text-[#202020]">
                  {item.date}
                </p>
              </div>

              <div className="col-span-4">
                <p className="text-[18px] text-[#202020]">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

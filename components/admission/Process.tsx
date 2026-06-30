import { applicationProcess } from "@/data/admission";

export default function Process() {
  return (
    <section className="bg-[#F5F3F1] py-24">
      <div className="mx-auto max-w-7xl px-8">
        {/* Heading */}

        <h2 className="mb-16 text-[44px] font-semibold text-[#C8A06B]">
          Application Process
        </h2>

        {/* Grid */}

        <div className="grid grid-cols-1 gap-y-16 gap-x-14 md:grid-cols-2 lg:grid-cols-3">
          {applicationProcess.map((step) => (
            <div key={step.number}>
              {/* Title Row */}

              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-5 w-5 items-center justify-center rounded-sm bg-[#C8A06B] text-[10px] font-semibold text-white">
                  {step.number}
                </div>

                <h3 className="text-[22px] font-semibold text-[#222]">
                  {step.title}
                </h3>
              </div>

              <p className="pl-8 text-[15px] leading-7 text-[#666]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

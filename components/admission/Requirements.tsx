import { undergraduate, graduate } from "@/data/admission";

export default function Requirements() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-8">
        {/* TITLE */}
        <h2 className="mb-16 text-[44px] font-semibold text-[#1f1f1f]">
          Admission Requirements
        </h2>

        {/* TWO COLUMNS */}
        <div className="grid grid-cols-1 gap-24 lg:grid-cols-2">
          {/* LEFT */}
          <div>
            <h3 className="mb-10 text-[22px] font-medium text-[#C8A06B]">
              Undergraduate (BFA / B.Arch)
            </h3>

            <div className="space-y-6">
              {undergraduate.map((item, i) => (
                <div key={i} className="flex gap-6">
                  <span className="text-[18px] font-light text-[#C8A06B]">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <p className="text-[16px] leading-7 text-[#333] max-w-[520px]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <h3 className="mb-10 text-[22px] font-medium text-[#C8A06B]">
              Graduate (MFA / M.Arch)
            </h3>

            <div className="space-y-6">
              {graduate.map((item, i) => (
                <div key={i} className="flex gap-6">
                  <span className="text-[18px] font-light text-[#C8A06B]">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <p className="text-[16px] leading-7 text-[#333] max-w-[520px]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Publications() {
  return (
    <section className="bg-[#0F0F0F] py-24">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-8 lg:flex-row lg:items-center">
        {/* Left Content */}
        <div>
          <h2 className="text-[46px] font-semibold leading-tight text-white">
            Research Publications
          </h2>

          <p className="mt-4 max-w-2xl text-[16px] leading-7 text-white/70">
            Access our faculty and student research journals, exhibition
            catalogues, and publications.
          </p>
        </div>

        {/* Button */}
        <button
          className="
            border
            border-white
            px-7
            py-3
            text-[14px]
            font-medium
            text-white
            transition
            hover:bg-white
            hover:text-black
          "
        >
          Inquire About Publications
        </button>
      </div>
    </section>
  );
}

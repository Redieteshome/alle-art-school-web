export default function VisionAndMission() {
  return (
    <section className="w-full bg-[#BFE6EA] px-6 py-10 sm:px-8 sm:py-12 lg:px-16 lg:py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
        <div className="flex flex-col">
          <p className="text-[#C47742] font-medium mb-3 text-sm sm:text-base">
            Our Vision
          </p>

          <p className="text-black leading-relaxed text-base sm:text-lg lg:text-xl">
            <b className="block text-2xl sm:text-3xl lg:text-4xl leading-tight mb-4">
              To be Africa's leading center for creative education and
              artistic research
            </b>
            We envision a school where the boundaries between disciplines
            dissolve, where traditional knowledge and contemporary innovation
            converge, and where our graduates become transformative voices in
            the global creative community.
          </p>
        </div>

        <div className="flex flex-col">
          <p className="text-[#C47742] font-medium mb-3 text-sm sm:text-base">
            Our Mission
          </p>

          <p className="text-gray-700 leading-relaxed text-base sm:text-lg lg:text-xl">
            <b className="block text-black text-2xl sm:text-3xl lg:text-4xl leading-tight mb-4">
              Cultivating artists who think, question, and create with depth
              and purpose
            </b>
            Founded on the belief that art transforms society, Atelier School
            of Art & Design has been cultivating creative talent for over five
            decades. Our intimate studio environment, distinguished faculty,
            and interdisciplinary approach prepare students to lead in art,
            design, and visual culture.
          </p>
        </div>
      </div>
    </section>
  );
}
const curriculum = [
  {
    number: "01",
    title: "Foundation Year",
    description:
      "All students begin with core skills in drawing, color theory, materials, and art history.",
  },
  {
    number: "02",
    title: "Studio Concentration",
    description:
      "Students specialize in their chosen departments while maintaining cross-disciplinary exploration.",
  },
  {
    number: "03",
    title: "Critical Studies",
    description:
      "Art history, theory, and cultural studies deepen conceptual understanding.",
  },
  {
    number: "04",
    title: "Professional Practice",
    description:
      "Portfolio development, exhibition preparation, internships, and career readiness.",
  },
  {
    number: "05",
    title: "Research Methods",
    description:
      "Students learn academic and studio research methodologies for creative inquiry.",
  },
  {
    number: "06",
    title: "Thesis Exhibition",
    description:
      "The final year culminates in a public exhibition showcasing each student's independent work.",
  },
];

export default function Curriculum() {
  return (
    <section className="bg-[#F8F5F0] py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-20 px-8 lg:grid-cols-2">
        {/* LEFT */}

        <div>
          <h2 className="text-[42px] font-bold text-[#222]">
            Curriculum Overview
          </h2>

          <p className="mt-8 text-[15px] leading-8 text-[#666]">
            Our curriculum is designed to develop the whole artist — technically
            skilled, conceptually engaged, historically informed, and
            professionally prepared.
          </p>

          <p className="mt-6 text-[15px] leading-8 text-[#666]">
            Students progress from foundational skills through increasing
            specialization, culminating in a thesis exhibition that demonstrates
            their creative and technical mastery.
          </p>

          <button
            className="
            mt-10
            rounded
            bg-[#C8A06B]
            px-8
            py-4
            text-white
            transition
            hover:bg-[#b58c55]
            "
          >
            View Application Requirements
          </button>
        </div>

        {/* RIGHT */}

        <div className="space-y-7">
          {curriculum.map((item, index) => (
            <div
              key={item.number}
              className={`flex gap-6  pb-7 ${index !== curriculum.length - 1
        ? "border-b border-[#E5DED5]"
        : ""
    }`}
            >
              <div
                className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded
                bg-[#C8A06B]
                text-lg
                font-semibold
                text-white
                "
              >
                {item.number}
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[#222]">
                  {item.title}
                </h3>

                <p className="mt-2 text-[15px] leading-7 text-[#666]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

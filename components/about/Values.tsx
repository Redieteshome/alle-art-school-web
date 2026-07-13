import React from "react";

interface Value {
  title: string;
  description: string;
}

const VALUES: Value[] = [
  {
    title: "Creative Excellence",
    description:
      "We hold ourselves to the highest standards of artistic and academic rigor, fostering environments where exceptional work emerges.",
  },
  {
    title: "Creative Excellence",
    description:
      "We hold ourselves to the highest standards of artistic and academic rigor, fostering environments where exceptional work emerges.",
  },
  {
    title: "Creative Excellence",
    description:
      "We hold ourselves to the highest standards of artistic and academic rigor, fostering environments where exceptional work emerges.",
  },
  {
    title: "Creative Excellence",
    description:
      "We hold ourselves to the highest standards of artistic and academic rigor, fostering environments where exceptional work emerges.",
  },
];

function ValueIcon() {
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D4A574]">
      <svg
        width="18"
        height="18"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="14" cy="14" r="11" stroke="white" strokeWidth="2.5" />
        <circle cx="14" cy="14" r="4" stroke="white" strokeWidth="2.5" />
      </svg>
    </div>
  );
}

function ValueCard({ title, description }: Value) {
  return (
    <div className="flex flex-col gap-4">
      <ValueIcon />
      <h3 className="text-2xl font-bold text-neutral-900">{title}</h3>
      <p className="text-base leading-relaxed text-black">
        {description}
      </p>
    </div>
  );
}

export default function CoreValues() {
  return (
    <section className="bg-white px-8 py-20 md:px-16">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 text-base text-neutral-500">What We Stand For</p>
        <h2 className="mb-16 text-xl font-bold tracking-tight text-neutral-900 md:text-3xl">
          Our Core Values
        </h2>

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value, i) => (
            <ValueCard key={i} title={value.title} description={value.description} />
          ))}
        </div>
      </div>
    </section>
  );
}
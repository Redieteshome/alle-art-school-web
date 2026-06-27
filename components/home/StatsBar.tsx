const stats = [
  { value: "1,200+", label: "Enrolled Students" },
  { value: "18+", label: "Faculty artists" },
  { value: "40+", label: "Years of excellence" },
  { value: "98%", label: "Graduate employment" },
];

export default function StatsBar() {
  return (
    <section className="w-full bg-[#C8A96E]">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4">

        {stats.map((stat, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-center py-6 px-4 border-r border-white/30 last:border-r-0"
          >
            <span className="text-white text-2xl font-bold">
              {stat.value}
            </span>
            <span className="text-white/80 text-sm mt-1 text-center">
              {stat.label}
            </span>
          </div>
        ))}

      </div>
    </section>
  );
}
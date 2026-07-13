export default function PartnersSection() {
  const partners = [
    { name: "Kuda", logo: "/Frame (3).png" },
    { name: "Yournotify", logo: "/Frame (2).png" },
    { name: "Orchestrate", logo: "/Frame (1).png" },
    { name: "RenMoney", logo: "/Frame.png" },
    { name: "AlphaX", logo: "/Vector (3).png" },
    { name: "Fliqpay", logo: "Vector (1).png" },
  ];

  return (
    <section className="w-full bg-[#BFE6EA] py-10">

      {/* Title */}
      <div className="text-center mb-8">
        <h2 className="text-sm md:text-base font-bold md:text-2xl tracking-wide text-gray-700">
          Partners & Collaborations
        </h2>
      </div>

      {/* Logos row */}
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-10 px-6">
        {partners.map((p, i) => (
          <div
            key={i}
            className="flex items-center justify-center opacity-70 hover:opacity-100 transition"
          >
            <img
              src={p.logo}
              alt={p.name}
              className="h-6 md:h-7 w-auto object-contain"
            />
          </div>
        ))}
      </div>

    </section>
  );
}
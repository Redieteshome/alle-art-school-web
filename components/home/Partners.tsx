export default function PartnersSection() {
  const partners = [
    { name: "Kuda", logo: "/logos/kuda.png" },
    { name: "Yournotify", logo: "/logos/yournotify.png" },
    { name: "Orchestrate", logo: "/logos/orchestrate.png" },
    { name: "RenMoney", logo: "/logos/renmoney.png" },
    { name: "AlphaX", logo: "/logos/alphax.png" },
    { name: "Fliqpay", logo: "/logos/fliqpay.png" },
  ];

  return (
    <section className="w-full bg-[#BFE6EA] py-10">

      {/* Title */}
      <div className="text-center mb-8">
        <h2 className="text-sm md:text-base tracking-wide text-gray-700">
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
"use client";

import Link from "next/link";
import Image from "next/image";
const stats = [
  { value: "1,200+", label: "Enrolled Students" },
  { value: "18+", label: "Faculty artists" },
  { value: "40+", label: "Years of excellence" },
  { value: "98%", label: "Graduate employment" },
];

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex flex-col">

      <Image
        src="/hero_image.png"
        alt="Hero"
        fill
        className="object-cover object-top"
      />

      <div className="absolute inset-0 " aria-hidden="true" />

      <div className="relative z-10 flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 pt-24 pb-8">

        <h1 className="text-5xl md:text-7xl font-bold font-Cabinet Grotesk leading-tight mb-6">
          <span className="block text-white ">Where Art</span>
          <span className=" text-[#C8A96E]">Meets </span>
          <span className="text-white">Vision</span>
        </h1>

        <p className="text-white/80 text-base md:text-lg max-w-xl leading-relaxed mb-8">
          Shaping the next generation of artists, designers, and creative thinkers through rigorous training and boundless imagination.
        </p>

        <div className="flex gap-4">
          <Link href="/admission" className="px-6 py-3 bg-[#C8A96E] hover:bg-[#b8965a] text-white text-sm font-medium transition-colors">
            Apply
          </Link>
          <Link href="/gallery" className="px-6 py-3 border border-white text-white text-sm font-medium hover:bg-white hover:text-black transition-colors">
            Explore
          </Link>
        </div>

      </div>


    </section>
  );
}
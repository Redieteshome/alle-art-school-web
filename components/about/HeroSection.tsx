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
        src="/hero_img.png"
        alt="Hero"
        fill
        className="object-cover object-top"
        priority
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      <div className="relative z-10 flex-1 flex flex-col justify-center px-6 sm:px-8 md:px-16 lg:px-24 pt-20 sm:pt-24 pb-8 max-w-5xl">
        <p className="text-base sm:text-lg md:text-xl tracking-wide text-[#C8A96E] mb-3 sm:mb-4">
          Who we are
        </p>
        <p className="text-white font-bold text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight mb-6">
          About Alle School
        </p>
        <p className="text-white/80 text-base sm:text-lg md:text-xl lg:text-2xl max-w-2xl leading-relaxed mb-8">
          A cornerstone of Ethiopian arts education for over six decades,
          shaping generations of artists, designers, and creative thinkers
        </p>
      </div>
    </section>
  );
}
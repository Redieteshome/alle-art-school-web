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
      />


      <div className="relative z-10 flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 pt-24 pb-8">
        <p>
          Who we are
        </p>
        <p className="text-bold">About Alle School</p>
        <p className="text-white/80 text-base md:text-lg max-w-xl leading-relaxed mb-8">
          A cornerstone of Ethiopian arts education for over six decades, shaping generations of artists, designers, and creative thinkers
        </p>

      </div>


    </section>
  );
}
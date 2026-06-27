"use client";

import { useState } from "react";
import Link from "next/link";

const slides = [
  {
    id: 0,
    image: "/images/hero-1.jpg", // Replace with your actual image paths
    headline: ["Where Art", "Meets Vision"],
    accentLine: 1, // index of the headline array to apply accent color
    subtext:
      "Shaping the next generation of artists, designers, and creative thinkers through rigorous training and boundless imagination.",
  },
  {
    id: 1,
    image: "/images/hero-2.jpg",
    headline: ["Where Craft", "Becomes Art"],
    accentLine: 1,
    subtext:
      "Discover programs that blend traditional techniques with contemporary vision at Ethiopia's most distinguished arts institution.",
  },
  {
    id: 2,
    image: "/images/hero-3.jpg",
    headline: ["Shape the", "Future of Art"],
    accentLine: 1,
    subtext:
      "Join a community of passionate creators dedicated to pushing the boundaries of artistic expression and design.",
  },
];

const stats = [
  { value: "1,200+", label: "Enrolled Students" },
  { value: "18+", label: "Faculty artists" },
  { value: "40+", label: "Years of excellence" },
  { value: "98%", label: "Graduate employment" },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const current = slides[activeSlide];

  return (
    <section className="hero">
      {/* Background image with overlay */}
      <div
        className="hero__bg"
        style={{ backgroundImage: `url(${current.image})` }}
        aria-hidden="true"
      />
      <div className="hero__overlay" aria-hidden="true" />

      {/* Content */}
      <div className="hero__content">
        <h1 className="hero__headline">
          {current.headline.map((line, i) => (
            <span
              key={i}
              className={
                i === current.accentLine
                  ? "hero__headline-line hero__headline-line--accent"
                  : "hero__headline-line"
              }
            >
              {line}
            </span>
          ))}
        </h1>

        <p className="hero__subtext">{current.subtext}</p>

        <div className="hero__actions">
          <Link href="/admission" className="hero__btn hero__btn--primary">
            Apply
          </Link>
          <Link href="/gallery" className="hero__btn hero__btn--secondary">
            Explore
          </Link>
        </div>

        {/* Dot pagination */}
        <div className="hero__dots" role="tablist" aria-label="Hero slides">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              role="tab"
              aria-selected={i === activeSlide}
              aria-label={`Slide ${i + 1}`}
              className={`hero__dot ${i === activeSlide ? "hero__dot--active" : ""}`}
              onClick={() => setActiveSlide(i)}
            />
          ))}
        </div>
      </div>

      {/* Stats bar */}
      <div className="hero__stats">
        {stats.map((stat, i) => (
          <div key={i} className="hero__stat">
            <span className="hero__stat-value">{stat.value}</span>
            <span className="hero__stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admission", href: "/admission" },
  { label: "Gallery", href: "/gallery" },
  { label: "Research", href: "/research" },
  { label: "News & Event", href: "/news" },
  { label: "Evan", href: "/evan" },
];

export default function Navbar() {
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY) {
        // scrolling DOWN → hide
        setVisible(false);
      } else {
        // scrolling UP → show
        setVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between mx-10 mt-5 px-6 py-4 bg-white shadow-sm transition-transform duration-300 ${visible ? "translate-y-0" : "-translate-y-[200%]"
        }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <Image
          src="/logo.png"
          alt="Alle School of Fine Arts and Design"
          width={40}
          height={40}
          className="rounded"
        />
        <div className="leading-tight">
          <span className="block font-semibold text-gray-900">Alle School of</span>
          <span className="block text-sm text-[#C4996C]">Fine Arts and Design</span>
        </div>
      </div>

      {/* Links */}
      <ul className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-gray-700 hover:text-black transition text-sm">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Link
        href="/contact"
        className="bg-[#C4996C] text-white px-4 py-2 rounded-md hover:bg-gray-800 transition text-sm"
      >
        Contact
      </Link>
    </nav>
  );
}
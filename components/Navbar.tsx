"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import MobileNavbar from "./MobileNavbar";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admission", href: "/admission" },
  { label: "Gallery", href: "/gallery" },
  { label: "Research", href: "/research" },
  { label: "News & Event", href: "/newsAndEvent" },
  { label: "Evagn", href: "/evagn" },
];

export default function Navbar() {
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Don't hide the navbar while the mobile menu is open
      if (!menuOpen) {
        if (currentScrollY > lastScrollY) {
          setVisible(false);
        } else {
          setVisible(true);
        }
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, menuOpen]);

  return (

    <nav
      className={`fixed top-5 left-4 right-4 sm:left-10 sm:right-10 z-50 flex items-center justify-between gap-3 px-4 sm:px-6 py-4 bg-white shadow-sm transition-transform duration-300 ${visible ? "translate-y-0" : "-translate-y-[200%]"
        }`}
    >
      {/* Logo */}
      <Link
        href="/"
        className="flex flex-1 min-w-0 items-center gap-2"
      >
        <Image
          src="/logo.png"
          alt="Alle School of Fine Arts and Design"
          width={40}
          height={40}
          className="rounded"
        />
        <div className="min-w-0 leading-tight">
          <span className="block font-semibold text-gray-900 text-sm sm:text-base">
            Alle School of
          </span>
          <span className="block text-xs sm:text-sm text-[#C4996C]">
            Fine Arts and Design
          </span>
        </div>
      </Link>

      {/* Desktop Links */}
      <ul className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="relative text-gray-700 text-sm font-medium transition-colors duration-300 hover:text-[#C4996C] after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#C4996C] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Desktop CTA */}
      <Link
        href="/contact"
        className="hidden md:inline-block bg-[#C4996C] text-white px-5 py-2.5 rounded-md text-sm font-medium shadow-sm transition-all duration-300 ease-out hover:bg-[#b3865c] hover:shadow-lg hover:-translate-y-0.5"
      >
        Contact
      </Link>

      {/* Mobile Navbar (renders below md breakpoint) */}
      <MobileNavbar
        navLinks={navLinks}
        menuOpen={menuOpen}
        onToggle={() => setMenuOpen((prev) => !prev)}

        onClose={() => setMenuOpen(false)}
      />
    </nav>
  );
}
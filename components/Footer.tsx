"use client";
import { useState } from "react";
import Link from "next/link";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-[#2a2a2a] text-white px-12 py-16">


      <div className="flex flex-col lg:flex-row gap-16 mb-12">

        <div className="flex-1 max-w-lg">
          <div className="flex items-center gap-3 mb-6">
            <img src="/logo.png" alt="Alle School Logo" className="w-14 h-14 object-cover" />
            <div className="leading-tight">
              <p className="text-white text-sm font-medium">Alle School of</p>
              <p className="text-[#C8723A] text-sm font-medium">fine Arts and Design</p>
            </div>
          </div>

          <p className="text-sm text-gray-300 mb-4">
            Join our newsletter to stay up to date on features and releases.
          </p>
          <div className="flex items-center border border-gray-500 rounded overflow-hidden mb-4 max-w-md">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-white px-4 py-3 text-sm text-white placeholder-gray-400 outline-none"
            />
            <button className="bg-[#C8723A] hover:bg-[#b5622e] transition-colors px-4 py-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
            Cultivating creative excellence and critical thinking through transformative education in visual arts and design.
          </p>
        </div>

        <div className="flex gap-16 lg:gap-24">

          <div>
            <h4 className="text-white font-semibold text-sm mb-5">School</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/academics" className="hover:text-white transition-colors">Academics</Link></li>
              <li><Link href="/admission" className="hover:text-white transition-colors">Admission</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-5">Explore</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
              <li><Link href="/research" className="hover:text-white transition-colors">Research</Link></li>
              <li><Link href="/newsAndEvent" className="hover:text-white transition-colors">News & Event</Link></li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5">Follow Us</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                  <FaFacebook className="w-5 h-5 text-[#C8723A]" /> Facebook
                </a>
              </li>
              <li>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                  <FaInstagram className="w-5 h-5 text-[#C8723A]" /> Instagram
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                  <FaLinkedin className="w-5 h-5 text-[#C8723A]" /> LinkedIn
                </a>
              </li>
              <li>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                  <FaYoutube className="w-5 h-5 text-[#C8723A]" /> Youtube
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-600 mb-6" />

      {/* Bottom Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#C8723A]">
        <p>© 2026 copyrights. All rights reserved.</p>
        <div className="flex gap-6 text-gray-400">
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link href="/cookies" className="hover:text-white transition-colors">Cookies Settings</Link>
        </div>
      </div>

    </footer>
  );
}
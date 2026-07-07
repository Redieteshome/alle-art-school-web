"use client";

import Link from "next/link";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Menu, X } from "lucide-react";

type NavLink = {
  label: string;
  href: string;
};

type MobileNavbarProps = {
  navLinks: NavLink[];
  menuOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
};

export default function MobileNavbar({
  navLinks,
  menuOpen,
  onToggle,
  onClose,
}: MobileNavbarProps) {
  return (

    <div className="ml-auto flex items-center md:hidden shrink-0">
      {/* Toggle Button */}
      <button
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={menuOpen ? onClose : onToggle}
        className="inline-flex shrink-0 items-center justify-center p-2 rounded-md text-gray-700 hover:text-black hover:bg-gray-100 transition"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <Dialog
        open={menuOpen}
        onClose={onClose}
        transition
        className="fixed inset-0 z-50"
      >



        {/* Panel wrapper — positions the menu just under the navbar */}
        <div className="fixed top-20 left-0 right-0 px-4 flex justify-center">
          <DialogPanel
            transition
            className="w-full max-w-md bg-white shadow-lg rounded-lg overflow-hidden
                       transition duration-300 ease-out
                       data-[closed]:opacity-0 data-[closed]:-translate-y-4"
          >
            <ul className="flex flex-col divide-y divide-gray-100">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="block px-6 py-3 text-gray-700 hover:text-black hover:bg-gray-50 transition text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="px-6 py-4">
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="block text-center bg-[#C4996C] text-white px-4 py-2 rounded-md hover:rounded-xl transition text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </DialogPanel>
        </div>
      </Dialog>
    </div>
  );
}
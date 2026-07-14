"use client";

import { Search, SlidersHorizontal } from "lucide-react";

interface GalleryToolbarProps {
  selected: string;
  onSelect: (category: string) => void;
  search: string;
  onSearch: (value: string) => void;
}

const categories = ["All Works", "Student", "Faculty"];

export default function GalleryToolbar({
  selected,
  onSelect,
  search,
  onSearch,
}: GalleryToolbarProps) {
  return (
    <section className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-14 lg:flex-row lg:items-center lg:justify-between">
      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => onSelect(item)}
            className={`rounded-sm border px-5 py-2 text-sm font-medium transition
              ${
                selected === item
                  ? "border-[#C79A63] bg-[#C79A63] text-white"
                  : "border-gray-200 bg-white text-gray-700 hover:border-[#C79A63]"
              }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Search + Filter */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="flex h-11 w-[320px] items-center rounded-lg border border-gray-300 bg-white px-4">
          <Search size={18} className="mr-3 text-gray-500" />

          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500"
          />
        </div>

        {/* Filter */}
        <button className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-300 bg-white transition hover:border-[#C79A63]">
          <SlidersHorizontal size={18} className="text-gray-700" />
        </button>
      </div>
    </section>
  );
}

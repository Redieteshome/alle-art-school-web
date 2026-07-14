"use client";

import { useState } from "react";

import Hero from "@/components/gallery/Hero";
import GalleryToolbar from "@/components/gallery/GalleryToolbar";
import GalleryGrid from "@/components/gallery/GalleryGrid";

import { artworks } from "@/data/gallery";

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Works");
  const [search, setSearch] = useState("");

  return (
    <main className="bg-white" >
      {/* Hero */}
      <Hero />

      {/* Toolbar */}
      <GalleryToolbar
        selected={selectedCategory}
        onSelect={setSelectedCategory}
        search={search}
        onSearch={setSearch}
      />

      {/* Gallery */}
      <GalleryGrid
        artworks={artworks}
        selected={selectedCategory}
        search={search}
      />
    </main>
  );
}

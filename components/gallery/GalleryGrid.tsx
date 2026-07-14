import { Artwork } from "@/data/gallery";
import ArtworkCard from "./ArtworkCard";

interface GalleryGridProps {
  artworks: Artwork[];
  selected: string;
  search: string;
}

export default function GalleryGrid({
  artworks,
  selected,
  search,
}: GalleryGridProps) {
  const filteredArtworks = artworks.filter((artwork) => {
    // Category filter
    const matchesCategory =
      selected === "All Works" || artwork.category === selected;

    // Search filter
    const query = search.toLowerCase();

    const matchesSearch =
      artwork.title.toLowerCase().includes(query) ||
      artwork.artist.toLowerCase().includes(query) ||
      artwork.type.toLowerCase().includes(query) ||
      artwork.medium.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="mx-auto max-w-7xl px-6 pb-20">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredArtworks.map((artwork) => (
          <ArtworkCard key={artwork.id} artwork={artwork} />
        ))}
      </div>

      {filteredArtworks.length === 0 && (
        <div className="flex justify-center py-20">
          <p className="text-gray-500">No artworks found.</p>
        </div>
      )}
    </section>
  );
}

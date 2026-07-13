import Image from "next/image";
import { Artwork } from "@/data/gallery";

interface ArtworkCardProps {
  artwork: Artwork;
}

export default function ArtworkCard({ artwork }: ArtworkCardProps) {
  return (
    <article className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      {/* Artwork Image */}
      <div className="relative h-[270px] w-full">
        <Image
          src={artwork.image}
          alt={artwork.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Card Content */}
      <div className="px-4 py-3">
        <p className="text-[11px] text-gray-500">
          {artwork.type} · {artwork.year}
        </p>

        <h3 className="mt-1 text-[22px] font-semibold leading-tight text-[#C47A45]">
          {artwork.title}
        </h3>

        <p className="mt-1 text-sm text-gray-900">
          {artwork.artist}
        </p>

        <p className="text-sm text-gray-500">
          {artwork.medium}
        </p>
      </div>
    </article>
  );
}
"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductGalleryProps {
  name: string;
  image: string;
  gallery?: string[];
}

export default function ProductGallery({
  name,
  image,
  gallery = [],
}: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(image);
  const images = [image, ...gallery.filter((item) => item !== image)];

  return (
    <div className="flex flex-col gap-6">
      <div className="aspect-[4/3] bg-surface-container-low relative overflow-hidden">
        <Image
          src={selectedImage}
          alt={name}
          fill
          className="object-contain transition-opacity duration-200"
          preload
          sizes="(max-width: 1024px) 100vw, 58vw"
        />
        <div className="absolute top-3 left-3 sm:top-6 sm:left-6 bg-primary text-on-primary px-3 sm:px-4 py-1 text-[9px] sm:text-[10px] font-bold tracking-[0.15em] sm:tracking-[0.2em] uppercase">
          Precision Instrument
        </div>
      </div>

      {images.length > 0 && (
        <div className="grid grid-cols-4 gap-2 sm:gap-4">
          {images.slice(0, 4).map((item, index) => (
            <button
              key={item}
              type="button"
              aria-label={`Show ${name} view ${index + 1}`}
              aria-pressed={selectedImage === item}
              className={`relative aspect-square bg-surface-container-high overflow-hidden cursor-pointer transition-transform hover:scale-105 ${
                selectedImage === item ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setSelectedImage(item)}
            >
              <Image
                src={item}
                alt={`${name} view ${index + 1}`}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 25vw, 15vw"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

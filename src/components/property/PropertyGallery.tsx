"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, Heart } from "lucide-react";
import { PropertyImage } from "@/types";
import { cn } from "@/lib/utils";

interface PropertyGalleryProps {
  images: PropertyImage[];
  title: string;
  status: "SALE" | "RENT";
}

export function PropertyGallery({ images, title, status }: PropertyGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const activeImage = images[selectedIndex] || {
    id: "fallback",
    url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    alt: title,
  };

  const prevImage = () => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-4">
      {/* Main Image Stage */}
      <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-elevated bg-surface-muted border border-[#E2E8E5]">
        <Image
          src={activeImage.url}
          alt={activeImage.alt || title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 70vw"
          className="object-cover transition-all duration-300"
        />

        {/* Gradient shadow overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />

        {/* Status Tag */}
        <div className="absolute top-6 left-6 z-10">
          <span
            className={cn(
              "px-4 py-1.5 rounded-pill text-xs font-bold uppercase tracking-wider shadow-card",
              status === "SALE" ? "bg-primary text-white" : "bg-accent text-primary"
            )}
          >
            {status === "SALE" ? "For Sale" : "For Rent"}
          </span>
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => setIsFavorite(!isFavorite)}
          aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute top-6 right-6 z-10 p-3 rounded-full bg-white/90 backdrop-blur-sm text-brand-text hover:text-red-500 hover:bg-white transition shadow-sm active:scale-95"
        >
          <Heart
            className={cn(
              "w-5 h-5 transition-colors",
              isFavorite ? "fill-red-500 text-red-500" : "text-brand-text"
            )}
          />
        </button>

        {/* Prev / Next controls */}
        {images.length > 1 && (
          <div className="absolute inset-y-0 left-4 right-4 flex items-center justify-between pointer-events-none">
            <button
              type="button"
              onClick={prevImage}
              aria-label="Previous photo"
              className="pointer-events-auto p-2.5 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-sm transition active:scale-90"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextImage}
              aria-label="Next photo"
              className="pointer-events-auto p-2.5 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-sm transition active:scale-90"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Counter Badge */}
        <div className="absolute bottom-6 right-6 z-10 px-3.5 py-1.5 rounded-pill bg-black/60 backdrop-blur-md text-white text-xs font-semibold tracking-wider flex items-center gap-1.5 border border-white/20">
          <Maximize2 className="w-3.5 h-3.5 text-accent" />
          <span>
            {selectedIndex + 1} / {images.length}
          </span>
        </div>
      </div>

      {/* Thumbnails Row */}
      {images.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
          {images.map((img, idx) => (
            <button
              key={img.id || idx}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={cn(
                "relative aspect-[16/10] w-24 sm:w-28 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all",
                selectedIndex === idx
                  ? "border-accent ring-2 ring-accent/30 scale-102"
                  : "border-transparent opacity-70 hover:opacity-100"
              )}
            >
              <Image
                src={img.url}
                alt={img.alt || `${title} photo ${idx + 1}`}
                fill
                sizes="120px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}


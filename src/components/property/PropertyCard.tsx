"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, MapPin, Bed, Bath, Maximize2, ArrowUpRight } from "lucide-react";
import { Property } from "@/types";
import { formatPrice, formatArea, cn } from "@/lib/utils";

interface PropertyCardProps {
  property: Property;
  className?: string;
}

export function PropertyCard({ property, className }: PropertyCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const primaryImage = property.images[0]?.url || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80";

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  return (
    <div
      className={cn(
        "group bg-white rounded-2xl overflow-hidden border border-[#E2E8E5] transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 flex flex-col",
        className
      )}
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-surface-muted">
        <Image
          src={primaryImage}
          alt={property.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Status Tag */}
        <div className="absolute top-4 left-4 z-10">
          <span
            className={cn(
              "px-3 py-1 rounded-pill text-xs font-semibold uppercase tracking-wider shadow-sm",
              property.status === "SALE"
                ? "bg-primary text-white"
                : "bg-accent text-primary"
            )}
          >
            {property.status === "SALE" ? "For Sale" : "For Rent"}
          </span>
        </div>

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={toggleFavorite}
          aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/90 backdrop-blur-sm text-brand-text hover:text-red-500 hover:bg-white transition shadow-sm active:scale-90"
        >
          <Heart
            className={cn(
              "w-4 h-4 transition-colors",
              isFavorite ? "fill-red-500 text-red-500" : "text-brand-text"
            )}
          />
        </button>

        {/* Price Overlay Banner */}
        <div className="absolute bottom-3 left-4 z-10 bg-primary/90 backdrop-blur-sm px-3.5 py-1.5 rounded-pill shadow-sm">
          <span className="text-white font-bold text-base tracking-tight">
            {formatPrice(property.price, property.currency)}
            {property.status === "RENT" && (
              <span className="text-xs font-normal text-white/80"> /mo</span>
            )}
          </span>
        </div>
      </div>

      {/* Body Info */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category Eyebrow */}
          <span className="text-[11px] font-bold text-accent uppercase tracking-wider block mb-1">
            {property.category}
          </span>

          {/* Title */}
          <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors line-clamp-1">
            <Link href={`/properties/${property.slug}`}>
              {property.title}
            </Link>
          </h3>

          {/* Location */}
          <p className="mt-1 flex items-center gap-1.5 text-xs text-brand-text-muted">
            <MapPin className="w-3.5 h-3.5 text-accent flex-shrink-0" />
            <span className="line-clamp-1">{property.city}, {property.country}</span>
          </p>
        </div>

        {/* Specs Row & Action */}
        <div className="mt-5 pt-4 border-t border-[#E2E8E5] flex items-center justify-between text-xs text-brand-text">
          <div className="flex items-center gap-4">
            {property.beds > 0 && (
              <div className="flex items-center gap-1">
                <Bed className="w-4 h-4 text-accent" />
                <span className="font-semibold">{property.beds}</span>
                <span className="text-brand-text-muted">Beds</span>
              </div>
            )}
            {property.baths > 0 && (
              <div className="flex items-center gap-1">
                <Bath className="w-4 h-4 text-accent" />
                <span className="font-semibold">{property.baths}</span>
                <span className="text-brand-text-muted">Baths</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Maximize2 className="w-4 h-4 text-accent" />
              <span className="font-semibold">{formatArea(property.areaSqft)}</span>
            </div>
          </div>

          {/* Details Link Icon */}
          <Link
            href={`/properties/${property.slug}`}
            aria-label={`View details for ${property.title}`}
            className="w-8 h-8 rounded-full bg-surface-muted flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-primary transition-all ml-2 flex-shrink-0"
          >
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}


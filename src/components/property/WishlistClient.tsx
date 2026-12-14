"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Trash2, ArrowUpRight, Bed, Bath, Maximize2, MapPin } from "lucide-react";
import { Property } from "@/types";
import { formatPrice, formatArea } from "@/lib/utils";

interface WishlistClientProps {
  initialProperties: Property[];
}

export function WishlistClient({ initialProperties }: WishlistClientProps) {
  const [items, setItems] = useState<Property[]>(initialProperties);

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((p) => p.id !== id));
  };

  const clearAll = () => {
    setItems([]);
  };

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center border border-[#E2E8E5] shadow-card max-w-xl mx-auto my-12">
        <div className="w-16 h-16 rounded-full bg-surface-muted flex items-center justify-center text-accent mx-auto mb-4">
          <Heart className="w-8 h-8 text-accent" />
        </div>
        <h2 className="text-xl font-bold text-primary">Your Wishlist is Empty</h2>
        <p className="mt-2 text-sm text-brand-text-muted">
          You haven&apos;t saved any properties yet. Explore our curated collections and click the heart icon on any listing to save it here.
        </p>
        <Link
          href="/properties"
          className="mt-6 inline-flex items-center gap-2 px-8 py-3 rounded-pill bg-accent hover:bg-accent-hover text-primary font-bold text-xs uppercase tracking-wider transition shadow-sm"
        >
          <span>Browse Featured Properties</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#E2E8E5]">
        <span className="text-xs font-semibold text-brand-text-muted">
          Showing <span className="font-bold text-primary">{items.length}</span> saved luxury listings
        </span>
        <button
          type="button"
          onClick={clearAll}
          className="text-xs font-bold text-red-600 hover:text-red-700 hover:underline flex items-center gap-1.5"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Wishlist</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((property) => {
          const primaryImage =
            property.images[0]?.url ||
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80";

          return (
            <div
              key={property.id}
              className="group bg-white rounded-2xl overflow-hidden border border-[#E2E8E5] shadow-card hover:shadow-elevated transition-all flex flex-col justify-between"
            >
              <div>
                {/* Image Stage */}
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-surface-muted">
                  <Image
                    src={primaryImage}
                    alt={property.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Status tag */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-pill text-xs font-semibold uppercase tracking-wider bg-primary text-white shadow-sm">
                      {property.status === "SALE" ? "For Sale" : "For Rent"}
                    </span>
                  </div>

                  {/* Remove button */}
                  <button
                    type="button"
                    onClick={() => removeItem(property.id)}
                    aria-label="Remove from saved properties"
                    className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/90 backdrop-blur-sm text-red-500 hover:bg-red-500 hover:text-white transition shadow-sm"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  {/* Price */}
                  <div className="absolute bottom-3 left-4 z-10 bg-primary/95 backdrop-blur-sm px-3.5 py-1.5 rounded-pill shadow-sm">
                    <span className="text-white font-bold text-base tracking-tight">
                      {formatPrice(property.price, property.currency)}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5">
                  <span className="text-[11px] font-bold text-accent uppercase tracking-wider block mb-1">
                    {property.category}
                  </span>
                  <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors line-clamp-1">
                    <Link href={`/properties/${property.slug}`}>{property.title}</Link>
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-brand-text-muted">
                    <MapPin className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                    <span>{property.city}, {property.country}</span>
                  </p>
                </div>
              </div>

              {/* Specs & Link */}
              <div className="px-5 pb-5 pt-4 border-t border-[#E2E8E5] flex items-center justify-between text-xs">
                <div className="flex items-center gap-3 text-brand-text">
                  <div className="flex items-center gap-1">
                    <Bed className="w-4 h-4 text-accent" />
                    <span className="font-semibold">{property.beds}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath className="w-4 h-4 text-accent" />
                    <span className="font-semibold">{property.baths}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Maximize2 className="w-4 h-4 text-accent" />
                    <span className="font-semibold">{formatArea(property.areaSqft)}</span>
                  </div>
                </div>

                <Link
                  href={`/properties/${property.slug}`}
                  className="px-3.5 py-1.5 rounded-pill bg-accent hover:bg-accent-hover text-primary font-bold text-xs transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


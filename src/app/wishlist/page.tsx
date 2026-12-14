import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, ChevronRight } from "lucide-react";
import { WishlistClient } from "@/components/property/WishlistClient";
import { mockProperties } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "My Saved Properties & Wishlist | RossyRealestate.com",
  description:
    "Review your curated portfolio of saved luxury estates, penthouses, and architectural listings.",
};

export default function WishlistPage() {
  // Pre-populate with first 3 properties for immediate visual review
  const initialWishlist = mockProperties.slice(0, 3);

  return (
    <div className="bg-surface-muted min-h-screen py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-brand-text-muted mb-8">
          <Link href="/" className="hover:text-primary transition">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-gray-400" />
          <span className="text-primary font-medium">Wishlist</span>
        </nav>

        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Private Portfolio</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-primary tracking-tight leading-tight">
            Your Saved Properties
          </h1>
          <p className="mt-4 text-base sm:text-lg text-brand-text-muted font-light leading-relaxed">
            Curate and compare residences you are actively evaluating. Request direct private showings or share your selection with your advisory team.
          </p>
        </div>

        {/* Client Wishlist Manager */}
        <WishlistClient initialProperties={initialWishlist} />
      </div>
    </div>
  );
}

